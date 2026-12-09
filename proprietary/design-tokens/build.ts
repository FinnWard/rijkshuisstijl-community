import { existsSync, mkdirSync } from 'node:fs';
import { appendFile, readFile, writeFile } from 'node:fs/promises';
import { registerHooks } from 'node:module';
import { posix } from 'node:path';
import { exit } from 'node:process';
import StyleDictionary from 'style-dictionary';
import type { Dictionary, PlatformConfig, TransformedTokens } from 'style-dictionary/types';
import { convertTokenData, fileHeader, stripMeta, usesReferences } from 'style-dictionary/utils';
import { fixCSSFile } from './src/transforms/css/cssFixers.js';
import { findForeignTokens, type LegacyName } from './src/transforms/rename-namespaces/rename.js';
import { registerTokenStudioTransformGroup } from './src/transforms/styleDictonary/styleDictionaryTransforms.js';

// Style Dictionary runs every javascript/* and typescript/* output through Prettier, which takes up
// ~70% of the build time. The unformatted output is equivalent, so we replace Prettier with a no-op.
// Style Dictionary imports Prettier lazily, so registering the hook here is early enough.
const prettierStubs: Record<string, string> = {
  'prettier/standalone': 'export const format = async (content) => content;',
  'prettier/plugins/babel': 'export default {};',
  'prettier/plugins/estree': 'export default {};',
  'prettier/plugins/typescript': 'export default {};',
};
registerHooks({
  resolve(specifier, context, nextResolve) {
    const stub = prettierStubs[specifier];
    if (stub) {
      return { url: `data:text/javascript,${encodeURIComponent(stub)}`, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
});

// Will take the theme name and remove all spaces and make it lowercase
const normalizeThemeName = (name: string): string => {
  return name.toLowerCase().replaceAll(/\s+/g, '');
};

const removeUnitlessLineHeightTransform = () => {
  // During update to W3C DTCG format, we found that the tokens-studio transformGroup
  // includes the transform "ts/size/lineheight" which transforms line-height token values declared with % into a unitless value.
  // This caused minor UI changes in many of our components. We decided that this is not something we want to have happen automatically.
  // Therefore we remove this specific transform from the transformGroup before building.
  const indexOfLineHeightTransform =
    StyleDictionary.hooks.transformGroups['tokens-studio'].indexOf('ts/size/lineheight');
  if (indexOfLineHeightTransform !== -1) {
    StyleDictionary.hooks.transformGroups['tokens-studio'].splice(indexOfLineHeightTransform, 1);
  }
};

StyleDictionary.registerAction({
  name: 'fixCSSTokens',
  do: async function (_dictionary, config) {
    const buildPath = config.buildPath || 'dist/';
    const files = config.files || [];
    // TS allows roundTo(), exponentiation (^) and basic calculations (without `calc()`) in their values, but these are not valid CSS.
    for (const file of files) {
      if (!file.destination) {
        throw new Error(`Expected a destination for build file in "${buildPath}".`);
      }

      const filePath = posix.join(buildPath, file.destination);
      console.log('🔧 fixing css:', filePath);
      await fixCSSFile(filePath);
    }
  },
  // No undo action available - files are deleted during cleanup.
  undo: function () {},
});

// Custom header to add generation date
StyleDictionary.registerFileHeader({
  name: 'nlds-rhc-header',
  fileHeader: function (defaultMessage = []) {
    return [...defaultMessage, `Generated on ${new Date().toUTCString()}`];
  },
});

// The built-in `json` format ignores `outputReferences`, so this variant restores the original
// reference (e.g. `{basis.color.default.color-default}`) for every token that used one.
StyleDictionary.registerFormat({
  name: 'json/dtcg',
  format: function ({ dictionary, options }) {
    const { outputReferences, usesDtcg } = options;
    const tokens = dictionary.allTokens.map((token) => {
      const originalValue = token.original['$value'];
      const keepReference =
        typeof outputReferences === 'function' ? outputReferences(token, { dictionary, usesDtcg }) : outputReferences;
      return keepReference && usesReferences(originalValue) ? { ...token, $value: originalValue } : token;
    });
    const nestedTokens = convertTokenData(tokens, { output: 'object', usesDtcg }) as TransformedTokens;
    return `${JSON.stringify(stripMeta(nestedTokens, options['stripMeta']), null, 2)}\n`;
  },
});

// Tokens from other design systems (e.g. `utrecht.*`, `nl.*`) are renamed to `rhc.*` by
// `src/transforms/rename-namespaces/rename.ts`. Users only see `rhc` and `basis` design tokens.
const PUBLIC_NAMESPACES = ['rhc', 'basis'];
const legacyNames: LegacyName[] = JSON.parse(await readFile('./src/legacy-names.json', 'utf8'));

const getTokenName = (transformName: string, path: string[], platformConfig: PlatformConfig) =>
  StyleDictionary.hooks.transforms[transformName].transform(
    { path, name: '', $value: '', value: '', original: { $value: '' }, filePath: '', isSource: true },
    platformConfig,
    {},
  ) as string;

/** Finds the built token for every legacy name, and the name the legacy token had in this platform. */
const getLegacyTokens = (dictionary: Dictionary, platform: PlatformConfig, nameTransform: string) => {
  const tokensByPath = new Map(dictionary.allTokens.map((token) => [token.path.join('.'), token]));
  return legacyNames.flatMap(({ legacy, rhc }) => {
    const token = tokensByPath.get(rhc);
    if (!token) return [];
    // Check that the transform we apply to the legacy name is the one that named the current token
    if (getTokenName(nameTransform, token.path, platform) !== token.name) {
      throw new Error(`Cannot determine the legacy name of "${legacy}": "${nameTransform}" did not name "${rhc}".`);
    }
    return [{ legacyName: getTokenName(nameTransform, legacy.split('.'), platform), token }];
  });
};

// The CSS of the other design systems that our components use (e.g. `@utrecht/button-css`) reads their own
// CSS variables. This internal, undocumented bridge gives those CSS variables the value of the rhc design token.
StyleDictionary.registerFormat({
  name: 'css/legacy-bridge',
  format: async function ({ dictionary, file, options, platform }) {
    const header = await fileHeader({ file });
    const declarations = getLegacyTokens(dictionary, platform, 'name/kebab')
      .map(({ legacyName, token }) => `  --${legacyName}: var(--${token.name});`)
      .join('\n');
    return `${header}${options['selectors'].join(',\n')} {\n${declarations}\n}\n`;
  },
});

const deprecationComment = (name: string) => `/** @deprecated Gebruik \`${name}\`. */`;

// Old JavaScript names of renamed design tokens, so existing imports keep working for one major version.
StyleDictionary.registerFormat({
  name: 'javascript/legacy-aliases',
  format: async function ({ dictionary, file, platform }) {
    const header = await fileHeader({ file });
    const aliases = getLegacyTokens(dictionary, platform, 'name/camel').map(
      ({ legacyName, token }) =>
        `${deprecationComment(token.name)}\nexport const ${legacyName} = ${JSON.stringify(token.$value ?? token.value)};`,
    );
    return `${header}${aliases.join('\n')}\n`;
  },
});

StyleDictionary.registerFormat({
  name: 'typescript/legacy-aliases',
  format: async function ({ dictionary, file, platform }) {
    const header = await fileHeader({ file });
    const aliases = getLegacyTokens(dictionary, platform, 'name/camel').map(
      ({ legacyName, token }) =>
        `${deprecationComment(token.name)}\nexport const ${legacyName}: ${typeof (token.$value ?? token.value) === 'number' ? 'number' : 'string'};`,
    );
    return `${header}${aliases.join('\n')}\n`;
  },
});

StyleDictionary.registerFormat({
  name: 'json/legacy-aliases',
  format: function ({ dictionary, platform }) {
    const aliases = Object.fromEntries(
      getLegacyTokens(dictionary, platform, 'name/camel').map(({ legacyName, token }) => [
        legacyName,
        token.$value ?? token.value,
      ]),
    );
    return `${JSON.stringify(aliases, null, 2)}\n`;
  },
});

const excludes = [
  'components/avatar',
  'components/form-field-option-label',
  'components/modal-dialog',
  'components/pagination/todo',
  'components/status-badge',
  'components/summary-list',
  'components/task-list',
  'components/toolbar-button',
];

// register token-studio transforms
registerTokenStudioTransformGroup(StyleDictionary);

// Get the platforms config
const getPlatformsConfig = (buildPath: string, themeName: string, bridgeSelectors?: string[]) => {
  return {
    javascript: {
      transformGroup: 'tokens-studio',
      transforms: ['name/camel'],
      buildPath,
      excludes,
      options: {
        fileHeader: 'nlds-rhc-header',
      },
      files: [
        {
          format: 'typescript/es6-declarations',
          destination: 'index.d.ts',
        },
        {
          format: 'typescript/module-declarations',
          destination: 'tokens.d.ts',
        },
        {
          destination: 'index.js',
          format: 'javascript/es6',
        },
        {
          destination: 'tokens.js',
          format: 'javascript/module',
        },
        {
          destination: 'index.tokens.json',
          format: 'json/nested',
        },
        {
          destination: 'index.json',
          format: 'json/flat',
        },
        {
          destination: 'deprecated.js',
          format: 'javascript/legacy-aliases',
        },
        {
          destination: 'deprecated.d.ts',
          format: 'typescript/legacy-aliases',
        },
        {
          destination: 'deprecated.json',
          format: 'json/legacy-aliases',
        },
        {
          destination: 'tokens.json',
          format: 'json/dtcg',
          options: {
            outputReferences: true,
            stripMeta: { keep: ['$value', '$type', '$description', '$deprecated', '$extensions'], usesDtcg: true },
          },
        },
      ],
    },
    web: {
      transformGroup: 'tokens-studio',
      transforms: ['name/kebab'],
      buildPath,
      excludes,
      actions: ['fixCSSTokens'],
      options: {
        fileHeader: 'nlds-rhc-header',
        outputReferences: true,
      },
      files: [
        {
          destination: 'root.css',
          format: 'css/variables',
        },
        {
          destination: 'index.css',
          format: 'css/variables',
          options: {
            selector: `.${themeName}`,
          },
        },
        {
          destination: '_variables.scss',
          format: 'scss/variables',
        },
        ...(bridgeSelectors
          ? [
              {
                destination: 'bridge.css',
                format: 'css/legacy-bridge',
                options: { selectors: bridgeSelectors },
              },
            ]
          : []),
      ],
    },
  };
};

const darkModeCSS = await readFile('./src/dark-mode.css', 'utf8');
const fluidCSS = await readFile('./src/fluid.css', 'utf8');

// Every stylesheet with design tokens loads the bridge, so the CSS of the other design systems keeps working
// without any changes for users. `@import` must come before all rules, so we put it right after the file header.
async function importBridge(buildPath: string, bridgePath: string) {
  for (const file of ['index.css', 'root.css']) {
    const filePath = posix.join(buildPath, file);
    const css = await readFile(filePath, 'utf8');
    const headerEnd = css.startsWith('/**') ? css.indexOf('*/') + 2 : 0;
    await writeFile(
      filePath,
      `${css.slice(0, headerEnd)}\n\n@import "${bridgePath}";\n${css.slice(headerEnd).replace(/^\n+/, '\n')}`,
    );
  }
}

// This will build the base theme lintblauw
async function buildBaseTokens() {
  // The bridge is the same for every theme, so we build it once for all theme class names.
  const themesJson = await readFile('./src/generated/themes.json', 'utf8');
  const themeClassNames = Object.keys(JSON.parse(themesJson)).map((theme) => `.${normalizeThemeName(theme)}`);
  const config = getPlatformsConfig('dist/', 'rhc-theme', [':root', '.rhc-theme', ...themeClassNames]);
  const StyleDictionaryBase = new StyleDictionary({
    log: { verbosity: 'verbose' },
    source: ['./src/**/base.tokens.json'],
    preprocessors: ['tokens-studio'],
    platforms: {
      ...config,
    },
  });
  await StyleDictionaryBase.hasInitialized;

  await StyleDictionaryBase.cleanAllPlatforms();
  await StyleDictionaryBase.buildAllPlatforms();

  await appendFile(`dist/index.css`, darkModeCSS);
  await appendFile(`dist/index.css`, fluidCSS);
  await importBridge('dist/', './bridge.css');
}

// This will build the themes
async function buildThemes() {
  const themesJson = await readFile('./src/generated/themes.json', 'utf8');
  const themes: Record<string, { tokens: unknown }> = JSON.parse(themesJson);

  // Process each theme separately
  for (const [theme, themeData] of Object.entries(themes)) {
    const themeName = normalizeThemeName(theme);
    const themesDir = `./src/generated/${themeName}`;

    // Create the theme directory if it doesn't exist
    if (!existsSync(themesDir)) {
      mkdirSync(themesDir, { recursive: true });
    }

    // Write individual theme tokens
    await writeFile(posix.join(themesDir, `tokens.json`), JSON.stringify(themeData.tokens, null, 2));

    const config = getPlatformsConfig(`dist/${themeName}/`, themeName);
    // Create a separate Style Dictionary instance for each theme
    const StyleDictionaryTheme = new StyleDictionary({
      log: { verbosity: 'verbose' },
      source: [`./src/generated/${themeName}/tokens.json`],
      preprocessors: ['tokens-studio'],
      platforms: {
        ...config,
      },
    });
    await StyleDictionaryTheme.hasInitialized;

    // Build this specific theme
    await StyleDictionaryTheme.cleanAllPlatforms();
    await StyleDictionaryTheme.buildAllPlatforms();

    // Append the fluid and dark mode CSS, with the appropriate class name
    await appendFile(
      `dist/${themeName}/index.css`,
      `${darkModeCSS}\n${fluidCSS}`.replaceAll('.rhc-theme', `.${themeName}`),
    );
    await importBridge(`dist/${themeName}/`, '../bridge.css');
  }
}

async function checkNamespaces() {
  const tokens = JSON.parse(await readFile('./figma/figma.tokens.json', 'utf8'));
  const foreign = findForeignTokens(tokens, PUBLIC_NAMESPACES);
  if (foreign.length > 0) {
    throw new Error(
      `These design tokens are not in the ${PUBLIC_NAMESPACES.join(' or ')} namespace, run "pnpm run rename-namespaces":\n${foreign.join('\n')}`,
    );
  }
}

async function build() {
  await checkNamespaces();
  removeUnitlessLineHeightTransform(); // This needs to happen before building anything
  await buildBaseTokens();
  await buildThemes();
}

await build().catch((error) => {
  console.error(error);
  exit(1);
});
