<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Ordered List (React)

De `OrderedList` rendert een genummerde lijst (`<ol>`) met `OrderedListItem`-componenten.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/ordered-list-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { OrderedList, OrderedListItem } from '@rijkshuisstijl-community/ordered-list-react';

export const Voorbeeld = () => (
  <OrderedList>
    <OrderedListItem>Log in met DigiD.</OrderedListItem>
    <OrderedListItem>Vul het formulier in.</OrderedListItem>
    <OrderedListItem>Verstuur je aanvraag.</OrderedListItem>
  </OrderedList>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-ordered-list--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/ordered-list/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/ordered-list-react/no-side-effects`: die variant importeert geen CSS.
