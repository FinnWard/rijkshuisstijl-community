/**
 * Moves design tokens from other design systems (`utrecht.*`, `nl.*`, `todo.*`, `ams.*`, `figma.*`)
 * into the public `rhc.*` namespace, using the rules in `src/namespace-map.json`.
 *
 * - Renames the tokens in every token set of `figma/figma.tokens.json`, and updates every `{reference}`.
 * - Writes `src/legacy-names.json`: the old name of every renamed token and its new rhc name.
 *   The build uses it to generate the internal bridge (`--utrecht-x: var(--rhc-x)`) that keeps the
 *   CSS of the other design systems working, and the deprecated JavaScript aliases.
 *
 * Usage:
 *   node --import=tsx ./src/transforms/rename-namespaces/rename.ts          (rename in place)
 *   node --import=tsx ./src/transforms/rename-namespaces/rename.ts --check  (fail if anything is left to rename)
 *
 * Running it again on an already renamed file is safe: it then only adds newly added non-rhc tokens.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { argv, exit } from 'node:process';

export interface NamespaceRule {
  from: string;
  to: string;
  reason?: string;
}

export interface NamespaceMap {
  namespaces: string[];
  precedence: string[];
  rules: NamespaceRule[];
}

export interface LegacyName {
  legacy: string;
  rhc: string;
}

interface Token {
  $value: unknown;
  [key: string]: unknown;
}
type TokenGroup = { [key: string]: TokenGroup | Token };
type TokensFile = Record<string, unknown>;

const TOKENS_FILE = './figma/figma.tokens.json';
const MAP_FILE = './src/namespace-map.json';
const LEGACY_NAMES_FILE = './src/legacy-names.json';
const REFERENCE_REGEX = /\{([^{}]+)\}/g;

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

const isToken = (value: unknown): value is Token => isObject(value) && Object.hasOwn(value, '$value');

const isTokenSetName = (key: string) => !key.startsWith('$');

/** Yields every token in a token set as `[path, token]`. */
function* walkTokens(group: TokenGroup, path: string[] = []): Generator<[string[], Token]> {
  for (const [key, value] of Object.entries(group)) {
    if (key.startsWith('$')) continue;
    if (isToken(value)) {
      yield [[...path, key], value];
    } else if (isObject(value)) {
      yield* walkTokens(value as TokenGroup, [...path, key]);
    }
  }
}

/** Applies the longest matching rule, or replaces the namespace by `rhc`. */
export const renamePath = (path: string, map: NamespaceMap): string => {
  const [namespace, ...rest] = path.split('.');
  if (!map.namespaces.includes(namespace)) return path;
  const rule = map.rules
    .filter(({ from }) => path === from || path.startsWith(`${from}.`))
    .sort((a, b) => b.from.length - a.from.length)[0];
  if (rule) return `${rule.to}${path.slice(rule.from.length)}`;
  return ['rhc', ...rest].join('.');
};

/** Replaces every `{reference}` in strings (also inside composite values) using the rename function. */
export const renameReferences = (value: unknown, rename: (path: string) => string): unknown => {
  if (typeof value === 'string') {
    return value.replaceAll(REFERENCE_REGEX, (_match, reference: string) => `{${rename(reference)}}`);
  }
  if (Array.isArray(value)) return value.map((item) => renameReferences(item, rename));
  if (isObject(value)) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, renameReferences(item, rename)]));
  }
  return value;
};

const byString = (a: string, b: string) => a.localeCompare(b);

const getTokenSets = (tokens: TokensFile) =>
  Object.entries(tokens).filter(([key]) => isTokenSetName(key)) as [string, TokenGroup][];

const setDeep = (group: TokenGroup, path: string[], token: Token, setName: string) => {
  const parentPath = path.slice(0, -1);
  let current = group;
  for (const [index, key] of parentPath.entries()) {
    const existing = current[key];
    if (isToken(existing)) {
      throw new Error(`"${path.slice(0, index + 1).join('.')}" in "${setName}" is a token, not a group.`);
    }
    current[key] ??= {};
    current = current[key] as TokenGroup;
  }
  const name = path.at(-1)!;
  if (Object.hasOwn(current, name)) {
    throw new Error(`"${path.join('.')}" already exists in token set "${setName}".`);
  }
  current[name] = token;
};

/** Collects the values of every token path, in every token set. */
const collectValues = (tokens: TokensFile) => {
  const valuesByPath = new Map<string, unknown[]>();
  for (const [, group] of getTokenSets(tokens)) {
    for (const [path, token] of walkTokens(group)) {
      const key = path.join('.');
      valuesByPath.set(key, [...(valuesByPath.get(key) ?? []), token.$value]);
    }
  }
  return valuesByPath;
};

/** Groups the token paths by their new name. */
const groupByNewName = (paths: Iterable<string>, rename: (path: string) => string) => {
  const sourcesByTarget = new Map<string, string[]>();
  for (const path of paths) {
    const target = rename(path);
    sourcesByTarget.set(target, [...(sourcesByTarget.get(target) ?? []), path]);
  }
  return sourcesByTarget;
};

/**
 * Decides which tokens can be merged into the token that gets the same name, and lists the collisions that cannot.
 * The token in the namespace with the highest precedence keeps the name.
 */
const resolveCollisions = (
  sourcesByTarget: Map<string, string[]>,
  valuesByPath: Map<string, unknown[]>,
  map: NamespaceMap,
  rename: (path: string) => string,
) => {
  const rank = (path: string) => {
    const index = map.precedence.indexOf(path.split('.')[0]);
    return index === -1 ? map.precedence.length : index;
  };
  const normalisedValues = (path: string) =>
    valuesByPath
      .get(path)!
      .map((value) => JSON.stringify(renameReferences(value, rename)))
      .sort(byString);

  const merged = new Set<string>();
  const errors: string[] = [];
  for (const [target, sources] of sourcesByTarget) {
    const [winner, ...losers] = [...sources].sort((a, b) => rank(a) - rank(b));
    const winnerValues = normalisedValues(winner);
    for (const loser of losers) {
      const loserValues = normalisedValues(loser);
      const sameValues = JSON.stringify(loserValues) === JSON.stringify(winnerValues);
      const onlyReferencesTarget = loserValues.every((value) => value === JSON.stringify(`{${target}}`));
      if (sameValues || onlyReferencesTarget) {
        merged.add(loser);
      } else {
        errors.push(
          `"${loser}" and "${winner}" would both be renamed to "${target}", but have different values (${loserValues.join(', ')} vs. ${winnerValues.join(', ')}).`,
        );
      }
    }
  }

  // A token cannot have the same name as a group of tokens (e.g. `rhc.icon.size` and `rhc.icon.size.md`)
  const targets = [...sourcesByTarget.keys()].sort(byString);
  for (const [index, target] of targets.entries()) {
    const next = targets[index + 1];
    if (next?.startsWith(`${target}.`)) {
      errors.push(
        `"${sourcesByTarget.get(target)!.join('", "')}" would be renamed to "${target}", which is also a group of tokens (e.g. "${next}").`,
      );
    }
  }

  return { merged, errors };
};

export interface RenameResult {
  tokens: TokensFile;
  legacyNames: LegacyName[];
}

/**
 * Renames all tokens in the other namespaces. Collisions (two tokens that end up with the same name)
 * are merged when they have the same values, or when one only references the other. Any other
 * collision throws: add a rule to the namespace map to resolve it.
 */
export const renameNamespaces = (tokens: TokensFile, map: NamespaceMap): RenameResult => {
  const rename = (path: string) => renamePath(path, map);
  const valuesByPath = collectValues(tokens);
  const sourcesByTarget = groupByNewName(valuesByPath.keys(), rename);
  const { merged, errors } = resolveCollisions(sourcesByTarget, valuesByPath, map, rename);
  if (errors.length > 0) {
    throw new Error(`Unresolved collisions, add a rule to ${MAP_FILE}:\n${errors.join('\n')}`);
  }

  // Rebuild every token set, keeping the order of the keys as much as possible
  const renamed: TokensFile = {};
  for (const [key, value] of Object.entries(tokens)) {
    if (!isTokenSetName(key) || !isObject(value)) {
      renamed[key] = value;
      continue;
    }
    const group: TokenGroup = {};
    for (const [path, token] of walkTokens(value as TokenGroup)) {
      const name = path.join('.');
      if (merged.has(name)) continue;
      setDeep(group, rename(name).split('.'), renameReferences(token, rename) as Token, key);
    }
    renamed[key] = group;
  }

  // Remember the old names, for the bridge and the deprecated aliases
  const legacyNames = [...valuesByPath.keys()]
    .filter((path) => rename(path) !== path)
    .map((path) => ({ legacy: path, rhc: rename(path) }))
    .sort((a, b) => byString(a.legacy, b.legacy));

  return { tokens: renamed, legacyNames };
};

/** Lists token paths that are not in the `rhc` or `basis` namespace. */
export const findForeignTokens = (tokens: TokensFile, allowed = ['rhc', 'basis']): string[] => {
  const foreign = new Set<string>();
  for (const [, group] of getTokenSets(tokens)) {
    for (const [path] of walkTokens(group)) {
      if (!allowed.includes(path[0])) foreign.add(path.join('.'));
    }
  }
  return [...foreign].sort(byString);
};

const MIGRATION_FILE = './MIGRATION.md';

const cssName = (path: string) => `--${path.replaceAll('.', '-')}`;

/** Writes the table with the old and new CSS variable of every renamed design token, for users who migrate. */
export const formatMigrationGuide = (legacyNames: LegacyName[]) => `<!-- @license CC0-1.0 -->

# Nieuwe namen voor design tokens

Alle design tokens heten nu \`rhc.*\` of \`basis.*\`. Design tokens die eerder de naam van een ander design system hadden (\`utrecht.*\`, \`nl.*\`, \`todo.*\`, \`ams.*\` en \`figma.*\`), hebben een nieuwe naam in de \`rhc\` namespace gekregen. De waarden zijn niet veranderd.

- Gebruik in je eigen CSS de nieuwe CSS-variabele, bijvoorbeeld \`var(--rhc-checkbox-border-color)\` in plaats van \`var(--utrecht-checkbox-border-color)\`.
- Wil je een design token voor je hele thema aanpassen, zet dan de nieuwe CSS-variabele op het element met de thema class (bijvoorbeeld \`.rhc-theme\`).
- In JavaScript heten de design tokens nu bijvoorbeeld \`rhcCheckboxBorderColor\` in plaats van \`utrechtCheckboxBorderColor\`. De oude namen staan tot de volgende major versie nog in \`dist/deprecated.js\` en \`dist/deprecated.json\`.

De oude CSS-variabelen blijven werken: \`index.css\` laadt \`bridge.css\`, die de oude CSS-variabelen de waarde van de nieuwe design tokens geeft. Die is nodig voor de CSS van de componenten van andere design systems die we gebruiken. De oude namen zijn deprecated: gebruik ze niet meer in je eigen code, ze verdwijnen uit de documentatie en de JavaScript-export in de volgende major versie.

Let op: \`bridge.css\` zet de oude CSS-variabelen op het element met de thema class. Een nieuwe CSS-variabele die je alleen voor een deel van de pagina aanpast (bijvoorbeeld op één component), komt daardoor nog niet aan bij componenten die de CSS van een ander design system gebruiken. Pas zo'n design token voorlopig aan op het element met de thema class.

Deze tabel wordt gemaakt door \`pnpm run rename-namespaces\`.

| Oude CSS-variabele | Nieuwe CSS-variabele |
| --- | --- |
${legacyNames.map(({ legacy, rhc }) => `| \`${cssName(legacy)}\` | \`${cssName(rhc)}\` |`).join('\n')}
`;

const mergeLegacyNames = (previous: LegacyName[], next: LegacyName[]): LegacyName[] => {
  const byLegacy = new Map(previous.map((entry) => [entry.legacy, entry]));
  for (const entry of next) byLegacy.set(entry.legacy, entry);
  return [...byLegacy.values()].sort((a, b) => a.legacy.localeCompare(b.legacy));
};

const main = async () => {
  const map: NamespaceMap = JSON.parse(await readFile(MAP_FILE, 'utf8'));
  const tokens: TokensFile = JSON.parse(await readFile(TOKENS_FILE, 'utf8'));

  if (argv.includes('--check')) {
    const foreign = findForeignTokens(tokens);
    if (foreign.length > 0) {
      console.error(
        `${foreign.length} design tokens are not in the rhc or basis namespace, run "pnpm run rename-namespaces":\n${foreign.join('\n')}`,
      );
      exit(1);
    }
    console.log('All design tokens are in the rhc or basis namespace.');
    return;
  }

  const { tokens: renamed, legacyNames } = renameNamespaces(tokens, map);

  let previous: LegacyName[] = [];
  try {
    previous = JSON.parse(await readFile(LEGACY_NAMES_FILE, 'utf8'));
  } catch {
    // First run: there is no list of legacy names yet
  }

  await writeFile(TOKENS_FILE, `${JSON.stringify(renamed, null, 2)}\n`);
  const allLegacyNames = mergeLegacyNames(previous, legacyNames);
  await writeFile(LEGACY_NAMES_FILE, `${JSON.stringify(allLegacyNames, null, 2)}\n`);
  await writeFile(MIGRATION_FILE, formatMigrationGuide(allLegacyNames));
  console.log(`Renamed ${legacyNames.length} design tokens to the rhc namespace.`);
};

if (import.meta.url === `file://${argv[1]}`) {
  await main();
}
