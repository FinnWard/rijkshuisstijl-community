<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Link List component

De `LinkList` is een lijst (`<ul>`) met losse links, elk een `LinkListLink`.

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
import { LinkList, LinkListLink } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <LinkList>
    <LinkListLink href="/huurtoeslag/">Huurtoeslag</LinkListLink>
    <LinkListLink href="/zorgtoeslag/">Zorgtoeslag</LinkListLink>
  </LinkList>
);
```

### Lijst met links

Een pijl voor de link geeft aan dat de link verwijst naar meer informatie over het onderwerp. Zonder pijl gebruik je de lijst bijvoorbeeld in een footer.

```tsx
import { Icon, LinkList, LinkListLink } from '@rijkshuisstijl-community/components-react';

export const MetPijl = () => (
  <LinkList>
    <LinkListLink href="/huurtoeslag/" icon={<Icon aria-hidden icon="chevron-right" />}>
      Huurtoeslag
    </LinkListLink>
    <LinkListLink href="/zorgtoeslag/" icon={<Icon aria-hidden icon="chevron-right" />}>
      Zorgtoeslag
    </LinkListLink>
  </LinkList>
);
```

### Links in kolommen

Zet meerdere lijsten in een [Column Layout](?path=/docs/rhc-columnlayout--docs), elk met een kop.

```tsx
<ColumnLayout>
  <section>
    <Heading level={2}>Toeslagen</Heading>
    <LinkList>…</LinkList>
  </section>
  <section>
    <Heading level={2}>Belastingen</Heading>
    <LinkList>…</LinkList>
  </section>
</ColumnLayout>
```

## Toegankelijkheid in de implementatie

- De lijst is een `<ul>`; schermlezers lezen het aantal links voor (WCAG 1.3.1).
- Elke link heeft een `href` en een tekst die het doel beschrijft (WCAG 2.4.4).
- Het icoon is decoratief.
- Gebruik `lang` op een link of deel van de linktekst in een andere taal (WCAG 3.1.2).

## API Referentie

### LinkList

Overige attributen van `<ul>` worden doorgegeven.

| Prop       | Type        | Default | Beschrijving                   |
| ---------- | ----------- | ------- | ------------------------------ |
| `children` | `ReactNode` | -       | De `LinkListLink`-componenten. |

### LinkListLink

Overige attributen van `<a>` worden doorgegeven.

| Prop       | Type        | Default | Beschrijving                                  |
| ---------- | ----------- | ------- | --------------------------------------------- |
| `href`     | `string`    | -       | Doel van de link. Verplicht.                  |
| `icon`     | `ReactNode` | -       | Icoon voor de tekst, meestal `chevron-right`. |
| `external` | `boolean`   | `false` | Externe link.                                 |
| `children` | `ReactNode` | -       | Tekst van de link.                            |
