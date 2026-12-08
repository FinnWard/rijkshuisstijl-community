<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Blockquote (React)

De `Blockquote` rendert een `<blockquote>` voor een citaat, met een optionele bronvermelding.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/blockquote-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { Blockquote } from '@rijkshuisstijl-community/blockquote-react';
import { Paragraph } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Blockquote>
    <Paragraph>Iedereen moet de website van de overheid kunnen gebruiken.</Paragraph>
  </Blockquote>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-blockquote--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/blockquote/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/blockquote-react/no-side-effects`: die variant importeert geen CSS.
