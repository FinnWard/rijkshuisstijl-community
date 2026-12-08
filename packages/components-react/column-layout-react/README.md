<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Column Layout (React)

De `ColumnLayout` verdeelt de inhoud over meerdere kolommen, afhankelijk van de beschikbare ruimte.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/column-layout-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { ColumnLayout } from '@rijkshuisstijl-community/column-layout-react';
import { Paragraph } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <ColumnLayout>
    <Paragraph>Eerste blok tekst.</Paragraph>
    <Paragraph>Tweede blok tekst.</Paragraph>
  </ColumnLayout>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-columnlayout--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/column-layout/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/column-layout-react/no-side-effects`: die variant importeert geen CSS.
