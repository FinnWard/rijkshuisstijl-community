<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Link List Link component

De `LinkListLink` is één link in een [Link List](?path=/docs/rhc-link-list--docs). Hij rendert een `<li>` met een `<a>`, en kan alleen binnen een `LinkList` staan.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/link-list-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Icon, LinkList, LinkListLink } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <LinkList>
    <LinkListLink href="/huurtoeslag/" icon={<Icon aria-hidden icon="chevron-right" />}>
      Huurtoeslag
    </LinkListLink>
  </LinkList>
);
```

## Toegankelijkheid in de implementatie

- Zie de toegankelijkheid bij ' + sb('rhc-link-list', 'Link List') + '.

## API Referentie

### LinkListLink

Overige attributen van `<a>` worden doorgegeven.

| Prop       | Type        | Default | Beschrijving                                  |
| ---------- | ----------- | ------- | --------------------------------------------- |
| `href`     | `string`    | -       | Doel van de link. Verplicht.                  |
| `icon`     | `ReactNode` | -       | Icoon voor de tekst, meestal `chevron-right`. |
| `external` | `boolean`   | `false` | Externe link.                                 |
| `children` | `ReactNode` | -       | Tekst van de link.                            |
