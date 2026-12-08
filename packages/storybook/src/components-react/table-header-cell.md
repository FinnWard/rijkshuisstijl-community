<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Table Header Cell component

De `TableHeaderCell` rendert een `<th>` in een [Table](?path=/docs/rhc-table--docs). De component bouwt op de TableHeaderCell van Utrecht en voegt `alignCell` en een sorteerknop toe.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Deze component zit alleen in `@rijkshuisstijl-community/components-react`; er is geen los package.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Table, TableHeader, TableHeaderCell, TableRow } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHeaderCell scope="col">Dag</TableHeaderCell>
        <TableHeaderCell scope="col">Tijd</TableHeaderCell>
      </TableRow>
    </TableHeader>
  </Table>
);
```

### Kop van een rij

Met `scope="row"` is de cel de kop van een rij en krijgt hij de bijbehorende styling.

```tsx
<TableRow>
  <TableHeaderCell scope="row">Maandag</TableHeaderCell>
  <TableCell>09:00 - 17:00</TableCell>
</TableRow>
```

### Sorteerbare kolommen

Met `withSorting` komt de inhoud in een knop met een sorteericoon. `aria-sort` (`ascending` of `descending`) kiest het icoon. Het sorteren doe je zelf met een `onClick`.

Let op: `TableHeaderCell` gebruikt `aria-sort` nu alleen om het icoon te kiezen en zet het attribuut niet op de `<th>`. Schermlezers horen de sorteervolgorde dus niet. Vermeld de volgorde daarom ook in tekst, bijvoorbeeld in het bijschrift.

```tsx
<TableHeaderCell aria-sort="descending" onClick={() => sorteerOp('datum')} scope="col" withSorting>
  Datum
</TableHeaderCell>
```

### Uitlijning

```tsx
<TableHeaderCell alignCell="end" scope="col">
  Bedrag
</TableHeaderCell>
```

## Toegankelijkheid in de implementatie

- Geef elke kop een `scope`: `col` voor kolommen, `row` voor rijen (WCAG 1.3.1).
- Bij `withSorting` is de kop een `<button type="button">` en dus met het toetsenbord te bedienen (WCAG 2.1.1).
- Let op: `TableHeaderCell` gebruikt `aria-sort` nu alleen om het icoon te kiezen en zet het attribuut niet op de `<th>`. Schermlezers horen de sorteervolgorde dus niet. Vermeld de volgorde daarom ook in tekst, bijvoorbeeld in het bijschrift.

## API Referentie

### TableHeaderCell

Overige HTML-attributen worden doorgegeven aan de `<th>`.

| Prop            | Type                                               | Default | Beschrijving                                         |
| --------------- | -------------------------------------------------- | ------- | ---------------------------------------------------- |
| `scope`         | `'col' \| 'row' \| 'colgroup' \| 'rowgroup'`       | -       | Waarvoor de cel de kop is.                           |
| `withSorting`   | `boolean`                                          | `false` | Zet de inhoud in een knop met een sorteericoon.      |
| `aria-sort`     | `'ascending' \| 'descending' \| 'none' \| 'other'` | -       | Kiest het sorteericoon (zie de opmerking hierboven). |
| `alignCell`     | `'start' \| 'center' \| 'end'`                     | -       | Horizontale uitlijning van de inhoud.                |
| `numericColumn` | `boolean`                                          | -       | Styling voor een kolom met getallen (van Utrecht).   |
| `selected`      | `boolean`                                          | -       | Styling voor een geselecteerde kolom (van Utrecht).  |
| `sticky`        | `boolean`                                          | -       | Houdt de kop zichtbaar bij scrollen (van Utrecht).   |
| `className`     | `string`                                           | -       | Extra CSS-classes.                                   |
| `ref`           | `Ref<HTMLTableCellElement>`                        | -       | Ref naar de `<th>`.                                  |
