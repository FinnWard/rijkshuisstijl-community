<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Data Summary Item component

Het `DataSummaryItem` is één gegeven binnen een [Data Summary](?path=/docs/rhc-datasummary--docs). Gebruik het alleen binnen een `DataSummary`, omdat het `<dt>`- en `<dd>`-elementen rendert.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/data-summary-item-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { DataSummary, DataSummaryItem } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <DataSummary>
    <DataSummaryItem href="/wijzigen/adres/" itemKey="Adres" itemValue="Dorpsstraat 1, Utrecht">
      Adres wijzigen
    </DataSummaryItem>
  </DataSummary>
);
```

## Toegankelijkheid in de implementatie

- Zie de toegankelijkheid bij ' + sb('rhc-datasummary', 'Data Summary') + '.

## API Referentie

### DataSummaryItem

Overige HTML-attributen van het element worden doorgegeven.

| Prop        | Type                                                           | Default   | Beschrijving                                  |
| ----------- | -------------------------------------------------------------- | --------- | --------------------------------------------- |
| `itemKey`   | `string`                                                       | -         | Naam van het gegeven. Verplicht.              |
| `itemValue` | `string`                                                       | -         | Waarde van het gegeven. Verplicht.            |
| `href`      | `string`                                                       | -         | Doel van de actie; alleen samen met children. |
| `target`    | `'_self' \| '_blank' \| '_parent' \| '_top' \| '_unfencedTop'` | `'_self'` | `target` van de link.                         |
| `children`  | `ReactNode`                                                    | -         | Tekst van de link.                            |
