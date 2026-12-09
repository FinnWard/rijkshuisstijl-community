import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import {
  findForeignTokens,
  formatMigrationGuide,
  type NamespaceMap,
  renameNamespaces,
  renamePath,
  renameReferences,
} from './rename.js';

const map: NamespaceMap = {
  namespaces: ['utrecht', 'nl', 'todo'],
  precedence: ['rhc', 'nl', 'utrecht', 'todo'],
  rules: [
    { from: 'utrecht.textbox', to: 'rhc.text-input' },
    { from: 'utrecht.textbox.hover', to: 'rhc.text-input.interaction.hover' },
  ],
};

describe('renamePath', () => {
  test('replaces the namespace by rhc', () => {
    expect(renamePath('utrecht.alert.color', map)).toBe('rhc.alert.color');
    expect(renamePath('nl.paragraph.font-size', map)).toBe('rhc.paragraph.font-size');
  });
  test('uses the longest matching rule', () => {
    expect(renamePath('utrecht.textbox.color', map)).toBe('rhc.text-input.color');
    expect(renamePath('utrecht.textbox.hover.color', map)).toBe('rhc.text-input.interaction.hover.color');
  });
  test('only matches whole path segments', () => {
    expect(renamePath('utrecht.textbox-group.color', map)).toBe('rhc.textbox-group.color');
  });
  test('keeps rhc and basis tokens', () => {
    expect(renamePath('rhc.color.wit', map)).toBe('rhc.color.wit');
    expect(renamePath('basis.color.default.bg-document', map)).toBe('basis.color.default.bg-document');
  });
});

const rename = (path: string) => renamePath(path, map);

describe('renameReferences', () => {
  test('renames references in strings', () => {
    expect(renameReferences('{utrecht.textbox.color}', rename)).toBe('{rhc.text-input.color}');
    expect(renameReferences('{nl.button.size} * 2 + {basis.space.sm}', rename)).toBe(
      '{rhc.button.size} * 2 + {basis.space.sm}',
    );
  });
  test('renames references in composite values', () => {
    expect(renameReferences({ fontFamily: '{nl.heading.font-family}', fontSize: '1rem' }, rename)).toEqual({
      fontFamily: '{rhc.heading.font-family}',
      fontSize: '1rem',
    });
  });
});

describe('renameNamespaces', () => {
  test('moves tokens to the rhc namespace and records the legacy names', () => {
    const { tokens, legacyNames } = renameNamespaces(
      {
        'components/alert': {
          utrecht: { alert: { color: { $type: 'color', $value: '{nl.paragraph.color}' } } },
        },
        'components/paragraph': {
          nl: { paragraph: { color: { $type: 'color', $value: '{basis.color.default.color-document}' } } },
        },
        $themes: [],
      },
      map,
    );
    expect(tokens).toEqual({
      'components/alert': {
        rhc: { alert: { color: { $type: 'color', $value: '{rhc.paragraph.color}' } } },
      },
      'components/paragraph': {
        rhc: { paragraph: { color: { $type: 'color', $value: '{basis.color.default.color-document}' } } },
      },
      $themes: [],
    });
    expect(legacyNames).toEqual([
      { legacy: 'nl.paragraph.color', rhc: 'rhc.paragraph.color' },
      { legacy: 'utrecht.alert.color', rhc: 'rhc.alert.color' },
    ]);
  });

  test('merges tokens that only reference the token with the same new name', () => {
    const { tokens, legacyNames } = renameNamespaces(
      {
        'components/badge/nl': { nl: { badge: { color: { $type: 'color', $value: 'red' } } } },
        'components/badge/utrecht': { utrecht: { badge: { color: { $type: 'color', $value: '{nl.badge.color}' } } } },
      },
      map,
    );
    expect(tokens).toEqual({
      'components/badge/nl': { rhc: { badge: { color: { $type: 'color', $value: 'red' } } } },
      'components/badge/utrecht': {},
    });
    expect(legacyNames).toContainEqual({ legacy: 'utrecht.badge.color', rhc: 'rhc.badge.color' });
  });

  test('merges tokens with the same value', () => {
    const { tokens } = renameNamespaces(
      {
        'components/checkbox': {
          utrecht: { checkbox: { color: { $type: 'color', $value: '{basis.color.x}' } } },
          todo: { checkbox: { color: { $type: 'color', $value: '{basis.color.x}' } } },
        },
      },
      map,
    );
    expect(tokens).toEqual({
      'components/checkbox': { rhc: { checkbox: { color: { $type: 'color', $value: '{basis.color.x}' } } } },
    });
  });

  test('fails when tokens with different values would get the same name', () => {
    expect(() =>
      renameNamespaces(
        {
          'components/badge/nl': { nl: { badge: { color: { $type: 'color', $value: 'red' } } } },
          'components/badge/utrecht': { utrecht: { badge: { color: { $type: 'color', $value: 'blue' } } } },
        },
        map,
      ),
    ).toThrow(/"utrecht.badge.color" and "nl.badge.color" would both be renamed to "rhc.badge.color"/);
  });

  test('fails when a token would get the name of a group of tokens', () => {
    expect(() =>
      renameNamespaces(
        {
          'components/icon': { utrecht: { icon: { size: { $type: 'dimension', $value: '1rem' } } } },
          'viewport/max': { rhc: { icon: { size: { md: { $type: 'dimension', $value: '1rem' } } } } },
        },
        map,
      ),
    ).toThrow(/also a group of tokens/);
  });
});

describe('figma.tokens.json', () => {
  test('only contains rhc and basis design tokens', () => {
    const tokens = JSON.parse(readFileSync('./figma/figma.tokens.json', 'utf8'));
    expect(findForeignTokens(tokens)).toEqual([]);
  });

  test('has an up-to-date migration guide', () => {
    const legacyNames = JSON.parse(readFileSync('./src/legacy-names.json', 'utf8'));
    expect(readFileSync('./MIGRATION.md', 'utf8')).toBe(formatMigrationGuide(legacyNames));
  });
});
