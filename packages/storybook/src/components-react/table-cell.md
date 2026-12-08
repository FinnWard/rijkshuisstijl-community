<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Table Cell component

De `TableCell` rendert een `<td>` in een [Table](?path=/docs/rhc-table--docs). De component bouwt op de TableCell van Utrecht en voegt `alignCell` toe.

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
import { Table, TableBody, TableCell, TableRow } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Table>
    <TableBody>
      <TableRow>
        <TableCell>Maandag</TableCell>
        <TableCell>09:00 - 17:00</TableCell>
      </TableRow>
    </TableBody>
  </Table>
);
```

### Uitlijning

Met `alignCell` lijn je de tekst uit. Gebruik `end` voor getallen, en lijn de kop van de kolom op dezelfde manier uit.

```tsx
<TableCell alignCell="end">€ 12,50</TableCell>
```

## Toegankelijkheid in de implementatie

- Een cel die een rij of kolom benoemt, is een `TableHeaderCell`, geen `TableCell` met vette tekst (WCAG 1.3.1).
- Laat geen cellen leeg zonder uitleg; zet bijvoorbeeld "geen" of "niet van toepassing" (WCAG 1.3.1).
- `alignCell` gebruikt een inline `style`. Geef je zelf ook een `style` mee, dan overschrijft die de uitlijning.

## API Referentie

### TableCell

Overige HTML-attributen worden doorgegeven aan de `<td>`.

| Prop                | Type                           | Default | Beschrijving                                       |
| ------------------- | ------------------------------ | ------- | -------------------------------------------------- |
| `alignCell`         | `'start' \| 'center' \| 'end'` | -       | Horizontale uitlijning van de inhoud.              |
| `numericColumn`     | `boolean`                      | -       | Styling voor een kolom met getallen (van Utrecht). |
| `selected`          | `boolean`                      | -       | Styling voor een geselecteerde cel (van Utrecht).  |
| `colSpan / rowSpan` | `number`                       | -       | Aantal kolommen of rijen dat de cel beslaat.       |
| `className`         | `string`                       | -       | Extra CSS-classes.                                 |
| `ref`               | `Ref<HTMLTableCellElement>`    | -       | Ref naar de `<td>`.                                |
