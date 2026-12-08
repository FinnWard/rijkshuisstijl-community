<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Pre-heading (React)

De `PreHeading` toont een korte tekst boven een kop, zoals "Stap 1 van 8".

## Installatie

```bash
pnpm add @rijkshuisstijl-community/pre-heading-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { PreHeading } from '@rijkshuisstijl-community/pre-heading-react';
import { Heading } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <PreHeading heading={<Heading level={1}>Persoonsgegevens</Heading>}>Stap 1 van 8</PreHeading>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-pre-heading--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/pre-heading/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/pre-heading-react/no-side-effects`: die variant importeert geen CSS.
