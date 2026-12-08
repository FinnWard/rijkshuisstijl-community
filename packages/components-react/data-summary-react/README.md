<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Data Summary (React)

De `DataSummary` toont een lijst met gegevens als `<dl>`.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/data-summary-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { DataSummary } from '@rijkshuisstijl-community/data-summary-react';
import { DataSummaryItem } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <DataSummary>
    <DataSummaryItem itemKey="Naam" itemValue="Jan Jansen" />
    <DataSummaryItem itemKey="Geboortedatum" itemValue="1 januari 1980" />
  </DataSummary>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-datasummary--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/data-summary/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/data-summary-react/no-side-effects`: die variant importeert geen CSS.
