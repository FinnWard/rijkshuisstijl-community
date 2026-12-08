<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Data Summary Item (React)

Het `DataSummaryItem` is één gegeven binnen een Data Summary.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/data-summary-item-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { DataSummaryItem } from '@rijkshuisstijl-community/data-summary-item-react';
import { DataSummary } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <DataSummary>
    <DataSummaryItem href="/wijzigen/adres/" itemKey="Adres" itemValue="Dorpsstraat 1, Utrecht">
      Adres wijzigen
    </DataSummaryItem>
  </DataSummary>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-data-summary-item--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/data-summary/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/data-summary-item-react/no-side-effects`: die variant importeert geen CSS.
