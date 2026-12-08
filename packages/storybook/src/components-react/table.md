<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Table component

De `Table` rendert een `<table>` met de styling van de huisstijl. De onderdelen `TableCaption`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, [TableHeaderCell](?path=/docs/rhc-table-header-cell--docs) en [TableCell](?path=/docs/rhc-table-cell--docs) komen uit dezelfde import. De component bouwt op de Table van Utrecht.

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
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
} from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Table>
    <TableCaption>Openingstijden</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHeaderCell scope="col">Dag</TableHeaderCell>
        <TableHeaderCell scope="col">Tijd</TableHeaderCell>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell>Maandag</TableCell>
        <TableCell>09:00 - 17:00</TableCell>
      </TableRow>
    </TableBody>
  </Table>
);
```

### Tabel met kolomkoppen

Gebruik `scope="col"` voor kolomkoppen en `scope="row"` voor de kop van een rij.

```tsx
<TableBody>
  <TableRow>
    <TableHeaderCell scope="row">Maandag</TableHeaderCell>
    <TableCell>09:00 - 17:00</TableCell>
  </TableRow>
</TableBody>
```

### Tabel met bijschrift

Het `TableCaption` is de naam van de tabel en moet het eerste kind van de `Table` zijn.

```tsx
<Table>
  <TableCaption>Aantal aanvragen per maand in 2026</TableCaption>…
</Table>
```

### Tabel met totaalrij

Zet een totaal in `TableFooter`. Vergeet `TableFooter` niet in de import.

```tsx
<TableFooter>
  <TableRow>
    <TableHeaderCell scope="row">Totaal</TableHeaderCell>
    <TableCell alignCell="end">1.204</TableCell>
  </TableRow>
</TableFooter>
```

### Sorteerbare kolommen

Met `withSorting` wordt de kop een knop met een sorteericoon. Het sorteren zelf doe je in je eigen code: een `onClick` op de `TableHeaderCell` komt op de `<th>` terecht en vangt de klik op de knop op.

Let op: `TableHeaderCell` gebruikt `aria-sort` nu alleen om het icoon te kiezen en zet het attribuut niet op de `<th>`. Schermlezers horen de sorteervolgorde dus niet. Vermeld de volgorde daarom ook in tekst, bijvoorbeeld in het bijschrift.

```tsx
<TableHeaderCell aria-sort={volgorde} onClick={() => sorteerOp('datum')} scope="col" withSorting>
  Datum
</TableHeaderCell>
```

### Uitlijning

Lijn getallen rechts uit met `alignCell="end"`, op de kop én op de cellen van de kolom.

```tsx
<TableRow>
  <TableHeaderCell alignCell="end" scope="col">
    Bedrag
  </TableHeaderCell>
</TableRow>
…
<TableRow>
  <TableCell alignCell="end">€ 12,50</TableCell>
</TableRow>
```

## Anatomie

- **`Table`**: `<table class="utrecht-table rhc-table">`.
- **`TableCaption`**: `<caption>`, het bijschrift.
- **`TableHeader`**, **`TableBody`**, **`TableFooter`**: `<thead>`, `<tbody>` en `<tfoot>`.
- **`TableRow`**: `<tr>`.
- **`TableHeaderCell`**: `<th>`, eventueel met een sorteerknop.
- **`TableCell`**: `<td>`.

## Toegankelijkheid in de implementatie

- Gebruik een tabel alleen voor gegevens in rijen en kolommen, niet voor de opmaak van de pagina (WCAG 1.3.1).
- Geef de tabel een naam met `TableCaption`, of met `aria-labelledby` naar een kop (WCAG 1.3.1).
- Gebruik `TableHeaderCell` met `scope="col"` of `scope="row"` voor koppen, zodat schermlezers bij elke cel de juiste kop voorlezen (WCAG 1.3.1).
- Bij brede tabellen: zet de tabel in een container met `overflow-x: auto` en `tabIndex={0}` met een naam, zodat de pagina zelf niet horizontaal scrollt en toetsenbordgebruikers de tabel kunnen scrollen (WCAG 1.4.10 en 2.1.1).
- Let op: `TableHeaderCell` gebruikt `aria-sort` nu alleen om het icoon te kiezen en zet het attribuut niet op de `<th>`. Schermlezers horen de sorteervolgorde dus niet. Vermeld de volgorde daarom ook in tekst, bijvoorbeeld in het bijschrift.

## API Referentie

### Table

Overige HTML-attributen worden doorgegeven aan de `<table>`.

| Prop        | Type     | Default | Beschrijving       |
| ----------- | -------- | ------- | ------------------ |
| `className` | `string` | -       | Extra CSS-classes. |

### TableCaption, TableHeader, TableBody, TableFooter, TableRow

Renderen `<caption>`, `<thead>`, `<tbody>`, `<tfoot>` en `<tr>`. Overige HTML-attributen worden doorgegeven.

### TableHeaderCell

Zie [Table Header Cell](?path=/docs/rhc-table-header-cell--docs).

### TableCell

Zie [Table Cell](?path=/docs/rhc-table-cell--docs).
