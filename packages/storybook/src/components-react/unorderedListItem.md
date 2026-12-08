<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Unordered List Item component

Het `UnorderedListItem` is een `<li>` in een [Unordered List](?path=/docs/rhc-unordered-list--docs). De component komt van Utrecht.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/unordered-list-item-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { UnorderedList, UnorderedListItem } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <UnorderedList>
    <UnorderedListItem>Paspoort</UnorderedListItem>
  </UnorderedList>
);
```

### Geneste opsomming

```tsx
<UnorderedListItem>
  Documenten
  <UnorderedList nested>
    <UnorderedListItem>Paspoort</UnorderedListItem>
  </UnorderedList>
</UnorderedListItem>
```

## Toegankelijkheid in de implementatie

- Gebruik het item alleen direct in een `UnorderedList` (WCAG 1.3.1).
- Een item mag een link, tekst of een geneste lijst bevatten, maar geen koppen die de structuur van de pagina dragen.

## API Referentie

### UnorderedListItem

Overige HTML-attributen worden doorgegeven aan de `<li>`.

| Prop        | Type        | Default | Beschrijving            |
| ----------- | ----------- | ------- | ----------------------- |
| `children`  | `ReactNode` | -       | De inhoud van het item. |
| `className` | `string`    | -       | Extra CSS-classes.      |
