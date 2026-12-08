<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Link List Card component

De `LinkListCard` is een card met een kop en een [Link List](?path=/docs/rhc-link-list--docs).

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/link-list-card-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { LinkListCard, LinkListLink } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <LinkListCard heading="Veelgezocht" headingLevel={2}>
    <LinkListLink href="/huurtoeslag/">Huurtoeslag aanvragen</LinkListLink>
    <LinkListLink href="/zorgtoeslag/">Zorgtoeslag aanvragen</LinkListLink>
    <LinkListLink href="/wijzigen/">Wijziging doorgeven</LinkListLink>
  </LinkListCard>
);
```

### Kaart met kop en links

Geef de links een icoon met `icon`.

```tsx
import { Icon, LinkListCard, LinkListLink } from '@rijkshuisstijl-community/components-react';

export const MetIconen = () => (
  <LinkListCard heading="Direct regelen" headingLevel={2}>
    <LinkListLink href="/huurtoeslag/" icon={<Icon aria-hidden icon="chevron-right" />}>
      Huurtoeslag aanvragen
    </LinkListLink>
  </LinkListCard>
);
```

## Toegankelijkheid in de implementatie

- Kies `headingLevel` passend bij de koppenstructuur van de pagina (WCAG 1.3.1).
- De links staan in een lijst; schermlezers lezen het aantal links voor.

## API Referentie

### LinkListCard

| Prop           | Type                    | Default | Beschrijving                   |
| -------------- | ----------------------- | ------- | ------------------------------ |
| `heading`      | `ReactNode`             | -       | Kop van de card. Verplicht.    |
| `headingLevel` | `1 \| 2 \| 3 \| 4 \| 5` | -       | Niveau van de kop. Verplicht.  |
| `children`     | `ReactNode`             | -       | De `LinkListLink`-componenten. |
| `className`    | `string`                | -       | Extra class.                   |
