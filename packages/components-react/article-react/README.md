<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Article (React)

De `Article` rendert een `<article>`-element en beperkt de breedte van de inhoud tot een prettige regellengte.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/article-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { Article } from '@rijkshuisstijl-community/article-react';
import { Heading, Paragraph } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Article>
    <Heading level={1}>Nieuwe regels voor huurtoeslag</Heading>
    <Paragraph>Vanaf 1 januari veranderen de regels voor de huurtoeslag.</Paragraph>
  </Article>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-article--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/article/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/article-react/no-side-effects`: die variant importeert geen CSS.
