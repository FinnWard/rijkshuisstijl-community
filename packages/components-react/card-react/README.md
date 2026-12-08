<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Card (React)

De `Card` groepeert een kop, korte tekst, metadata en eventueel een afbeelding over één onderwerp.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/card-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { Card } from '@rijkshuisstijl-community/card-react';

export const Voorbeeld = () => (
  <Card
    description="Een bijdrage in de huurkosten als je inkomen niet zo hoog is."
    heading="Huurtoeslag"
    headingLevel={3}
  />
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-card--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/card/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/card-react/no-side-effects`: die variant importeert geen CSS.
