<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Ordered List Item component

Het `OrderedListItem` is één item (`<li>`) in een [Ordered List](?path=/docs/rhc-ordered-list--docs).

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
  </OrderedList>
);
```

## Toegankelijkheid in de implementatie

- Zie de toegankelijkheid bij [Ordered List](?path=/docs/rhc-ordered-list--docs).

## API Referentie

### OrderedListItem

Rendert een `<li>`; overige attributen worden doorgegeven.

| Prop       | Type        | Default | Beschrijving         |
| ---------- | ----------- | ------- | -------------------- |
| `children` | `ReactNode` | -       | Inhoud van het item. |
