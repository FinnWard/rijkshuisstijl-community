<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Data Summary component

De `DataSummary` toont een lijst met gegevens als `<dl>`. Elk `DataSummaryItem` bevat een naam (`<dt>`), een waarde (`<dd>`) en eventueel een actie.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/data-summary-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { DataSummary, DataSummaryItem } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <DataSummary>
    <DataSummaryItem itemKey="Naam" itemValue="Jan Jansen" />
    <DataSummaryItem itemKey="Geboortedatum" itemValue="1 januari 1980" />
  </DataSummary>
);
```

### Gegevens onder elkaar

Dit is de standaard (`appearance="column"`): de naam staat boven de waarde.

```tsx
<DataSummary appearance="column">
  <DataSummaryItem itemKey="Naam" itemValue="Jan Jansen" />
</DataSummary>
```

### Gegevens in rijen

```tsx
<DataSummary appearance="row">
  <DataSummaryItem itemKey="Naam" itemValue="Jan Jansen" />
  <DataSummaryItem itemKey="Adres" itemValue="Dorpsstraat 1, Utrecht" />
</DataSummary>
```

### Gegevens met actie

Met `href` en children krijgt het item een link. Maak de linktekst specifiek.

```tsx
<DataSummary>
  <DataSummaryItem href="/wijzigen/adres/" itemKey="Adres" itemValue="Dorpsstraat 1, Utrecht">
    Adres wijzigen
  </DataSummaryItem>
</DataSummary>
```

### Gegevens zonder actie

Laat `href` weg voor gegevens die de gebruiker niet kan wijzigen.

```tsx
<DataSummary>
  <DataSummaryItem itemKey="BSN" itemValue="123456789" />
</DataSummary>
```

## Anatomie

| Element             | Class                                                         |
| ------------------- | ------------------------------------------------------------- |
| Lijst               | `rhc-data-summary rhc-data-summary--column` of `--row`        |
| Item                | `rhc-data-summary__item`                                      |
| Naam, waarde, actie | `rhc-data-summary__item-key`, `__item-value`, `__item-action` |

## Toegankelijkheid in de implementatie

- De `<dl>`-structuur koppelt naam en waarde voor schermlezers (WCAG 1.3.1).
- Linkteksten als "Wijzigen" zijn naast elkaar niet te onderscheiden. Noem het gegeven in de linktekst, of voeg visueel verborgen tekst toe (WCAG 2.4.4).
- Gebruik `target="_blank"` alleen als dat nodig is, en meld het in de linktekst.

## API Referentie

### DataSummary

Overige attributen van `<dl>` worden doorgegeven.

| Prop         | Type                | Default    | Beschrijving                      |
| ------------ | ------------------- | ---------- | --------------------------------- |
| `appearance` | `'column' \| 'row'` | `'column'` | Weergave van de items.            |
| `children`   | `ReactNode`         | -          | De `DataSummaryItem`-componenten. |

### DataSummaryItem

Overige HTML-attributen van het element worden doorgegeven.

| Prop        | Type                                                           | Default   | Beschrijving                                  |
| ----------- | -------------------------------------------------------------- | --------- | --------------------------------------------- |
| `itemKey`   | `string`                                                       | -         | Naam van het gegeven. Verplicht.              |
| `itemValue` | `string`                                                       | -         | Waarde van het gegeven. Verplicht.            |
| `href`      | `string`                                                       | -         | Doel van de actie; alleen samen met children. |
| `target`    | `'_self' \| '_blank' \| '_parent' \| '_top' \| '_unfencedTop'` | `'_self'` | `target` van de link.                         |
| `children`  | `ReactNode`                                                    | -         | Tekst van de link.                            |
