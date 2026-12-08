<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Unordered List component

De `UnorderedList` rendert een `<ul>`: een opsomming waarvan de volgorde niet belangrijk is. De items zijn [UnorderedListItem](?path=/docs/rhc-unorderedlistitem--docs)'s. De component bouwt op de UnorderedList van Utrecht.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/unordered-list-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { UnorderedList, UnorderedListItem } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <UnorderedList>
    <UnorderedListItem>Paspoort</UnorderedListItem>
    <UnorderedListItem>Identiteitskaart</UnorderedListItem>
    <UnorderedListItem>Rijbewijs</UnorderedListItem>
  </UnorderedList>
);
```

### Opsomming

Gebruik een opsomming voor drie of meer gelijkwaardige punten. Is de volgorde wel belangrijk, gebruik dan [Ordered List](?path=/docs/rhc-ordered-list--docs).

### Geneste opsomming

Zet de geneste lijst in een `UnorderedListItem` en geef die lijst `nested`. Dan krijgt die een andere marker.

```tsx
<UnorderedList>
  <UnorderedListItem>
    Documenten
    <UnorderedList nested>
      <UnorderedListItem>Paspoort</UnorderedListItem>
      <UnorderedListItem>Identiteitskaart</UnorderedListItem>
    </UnorderedList>
  </UnorderedListItem>
  <UnorderedListItem>Pasfoto</UnorderedListItem>
</UnorderedList>
```

## Toegankelijkheid in de implementatie

- Een `<ul>` met `<li>`'s laat schermlezers weten dat het een lijst is en hoeveel items er zijn (WCAG 1.3.1).
- Zet een geneste lijst altijd in een `UnorderedListItem`, nooit direct in de `UnorderedList`; dat is ongeldige HTML (WCAG 1.3.1).
- Maak geen lijst met tekens zoals `-` of `•` in losse alinea's (WCAG 1.3.1).

## API Referentie

### UnorderedList

Overige HTML-attributen worden doorgegeven aan de `<ul>`.

| Prop        | Type                    | Default | Beschrijving                                |
| ----------- | ----------------------- | ------- | ------------------------------------------- |
| `nested`    | `boolean`               | `false` | Styling voor een lijst in een andere lijst. |
| `className` | `string`                | -       | Extra CSS-classes.                          |
| `ref`       | `Ref<HTMLUListElement>` | -       | Ref naar de `<ul>`.                         |
