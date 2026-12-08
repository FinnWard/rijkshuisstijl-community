<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Ordered List component

De `OrderedList` rendert een genummerde lijst (`<ol>`) met `OrderedListItem`-componenten. Gebruik hem als de volgorde van de items belangrijk is.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/ordered-list-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { OrderedList, OrderedListItem } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <OrderedList>
    <OrderedListItem>Log in met DigiD.</OrderedListItem>
    <OrderedListItem>Vul het formulier in.</OrderedListItem>
    <OrderedListItem>Verstuur je aanvraag.</OrderedListItem>
  </OrderedList>
);
```

### Genummerde lijst

Met `start` begint de nummering bij een ander getal.

```tsx
<OrderedList start={4}>
  <OrderedListItem>Controleer je gegevens.</OrderedListItem>
  <OrderedListItem>Verstuur je aanvraag.</OrderedListItem>
</OrderedList>
```

### Geneste genummerde lijst

Zet de geneste lijst in het `OrderedListItem`, niet ernaast.

```tsx
<OrderedList>
  <OrderedListItem>
    Vul je gegevens in:
    <OrderedList>
      <OrderedListItem>je naam</OrderedListItem>
      <OrderedListItem>je adres</OrderedListItem>
    </OrderedList>
  </OrderedListItem>
  <OrderedListItem>Verstuur je aanvraag.</OrderedListItem>
</OrderedList>
```

## Toegankelijkheid in de implementatie

- De `<ol>` en `<li>` vertellen schermlezers hoeveel items er zijn en waar de gebruiker is (WCAG 1.3.1).
- Zet nummers niet zelf in de tekst; de lijst nummert automatisch.
- Zet alleen `OrderedListItem`-componenten direct in de lijst.

## API Referentie

### OrderedList

Overige attributen van `<ol>`, zoals `start` en `reversed`, worden doorgegeven.

| Prop       | Type        | Default | Beschrijving                      |
| ---------- | ----------- | ------- | --------------------------------- |
| `children` | `ReactNode` | -       | De `OrderedListItem`-componenten. |

### OrderedListItem

Rendert een `<li>`; overige attributen worden doorgegeven.

| Prop       | Type        | Default | Beschrijving         |
| ---------- | ----------- | ------- | -------------------- |
| `children` | `ReactNode` | -       | Inhoud van het item. |
