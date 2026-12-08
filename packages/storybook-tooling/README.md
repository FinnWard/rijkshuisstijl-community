<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community - Storybook tooling

Hulpfuncties die de Storybooks van de Rijkshuisstijl Community gebruiken. Ze voegen documentatie samen en maken de HTML-voorbeelden in de "Show code"-weergave leesbaar.

Het package is bedoeld voor intern gebruik, maar is beschikbaar gesteld aan de community.

## Installatie

```bash
pnpm add --save-dev @rijkshuisstijl-community/storybook-tooling
```

Het package levert TypeScript-bronbestanden (`src/**/*.ts`). Je bundler moet TypeScript kunnen verwerken. Storybook met Vite kan dat standaard.

## Gebruik

### `mergeMarkdown`

```ts
import { mergeMarkdown } from '@rijkshuisstijl-community/storybook-tooling/markdownUtils';
```

`mergeMarkdown(markdown: string[]): string` voegt meerdere Markdown-teksten samen met een lege regel ertussen. Daarna normaliseert de functie de koppen met [`remark-normalize-headings`](https://github.com/remarkjs/remark-normalize-headings): er blijft één H1 over en de overige koppen schuiven mee.

Zo geven de component-stories hun eigen documentatie door aan de Docs-pagina:

```tsx
import { mergeMarkdown } from '@rijkshuisstijl-community/storybook-tooling/markdownUtils';
import type { Meta } from '@storybook/react-vite';
import readme from './button.md?raw';

const meta = {
  title: 'Button',
  parameters: {
    docs: {
      description: {
        component: mergeMarkdown([readme]),
      },
    },
  },
} satisfies Meta;

export default meta;
```

Wil je technische fragmenten uit een ander package toevoegen, zoals de anatomie of de HTML-beschrijving van een Utrecht-component? Zet de eigen documentatie dan altijd vooraan: `mergeMarkdown([readme, anatomyDocs])`.

### `replaceMarkdown`

```ts
import { replaceMarkdown } from '@rijkshuisstijl-community/storybook-tooling/markdownUtils';
```

`replaceMarkdown(markdown: string, target: string, replacement: string, caseSensitive = false): string` vervangt elk voorkomen van `target` in de tekst, maar alleen als los woord. Het doel mag omgeven zijn door spaties, leestekens, `-`, `_` of backticks. Een woord waar het doel slechts een deel van is, blijft staan.

```ts
replaceMarkdown('Gebruik `utrecht-button` of de Button', 'utrecht', 'rhc');
// 'Gebruik `rhc-button` of de Button'
```

Standaard maakt de functie geen onderscheid tussen hoofdletters en kleine letters. Met `caseSensitive: true` vervangt ze alleen exacte overeenkomsten. `target` wordt als reguliere expressie gelezen: escape speciale tekens zelf.

### `formatHtml`

```ts
import { formatHtml } from '@rijkshuisstijl-community/storybook-tooling/formatHtml';
```

`formatHtml(html: string): string` zet elke tag en elk tekstfragment op een eigen regel en springt in met twee spaties per niveau. Gebruik dit in `parameters.docs.source.transform` om gerenderde HTML leesbaar te tonen. Lege elementen zoals `<input>` hebben geen sluittag en moeten als `<input />` geschreven zijn, anders loopt de inspringing op.

### `collapseSvgs`

```ts
import { collapseSvgs } from '@rijkshuisstijl-community/storybook-tooling/concatenateSvgs';
```

`collapseSvgs(html: string): string` vervangt elke inline `<svg>…</svg>` door `<svg />`. Zo blijven codevoorbeelden met iconen kort. Combineer de functie met `formatHtml`:

```ts
const transform = (html: string) => formatHtml(collapseSvgs(html));
```

## Testen

```bash
pnpm --filter @rijkshuisstijl-community/storybook-tooling test
```

Dit package is onderdeel van het [Rijkshuisstijl Community](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/README.md) project.
