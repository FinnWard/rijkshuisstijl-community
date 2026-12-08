<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Card component

De `Card` groepeert een kop, korte tekst, metadata en eventueel een afbeelding over één onderwerp. De kop kan een link zijn; de card zelf is niet klikbaar. Wil je dat de hele card klikbaar is, gebruik dan [Card as Link](?path=/docs/rhc-card-as-link--docs).

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/card-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Card } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Card
    description="Een bijdrage in de huurkosten als je inkomen niet zo hoog is."
    heading="Huurtoeslag"
    headingLevel={3}
  />
);
```

### Card met kop en beschrijving

Met `href` wordt de kop een link. `linkLabel` voegt onderaan een extra link naar hetzelfde doel toe.

```tsx
<Card
  description="Een bijdrage in de huurkosten als je inkomen niet zo hoog is."
  heading="Huurtoeslag"
  headingLevel={3}
  href="/huurtoeslag/"
  subheading="Toeslagen"
/>
```

### Card met afbeelding en metadata

```tsx
import { Card, Image } from '@rijkshuisstijl-community/components-react';

export const MetAfbeelding = () => (
  <Card
    description="Vanaf 1 januari veranderen de regels voor de huurtoeslag."
    heading="Nieuwe regels voor huurtoeslag"
    headingLevel={3}
    href="/nieuws/huurtoeslag/"
    image={<Image alt="" presentation src="/tulpen.jpg" />}
    metadata="Nieuwsbericht | 12 december 2026"
  />
);
```

### Overzicht van cards

Zet cards in een lijst, zodat schermlezers het aantal items voorlezen.

```tsx
import { Card, UnorderedList, UnorderedListItem } from '@rijkshuisstijl-community/components-react';

export const Overzicht = ({ items }: { items: { titel: string; tekst: string; url: string }[] }) => (
  <UnorderedList className="mijn-card-grid">
    {items.map((item) => (
      <UnorderedListItem key={item.url}>
        <Card description={item.tekst} heading={item.titel} headingLevel={3} href={item.url} />
      </UnorderedListItem>
    ))}
  </UnorderedList>
);
```

## Anatomie

| Element                        | Class                                                                 |
| ------------------------------ | --------------------------------------------------------------------- |
| Card                           | `rhc-card rhc-card--default`                                          |
| Afbeelding                     | `rhc-card__image`                                                     |
| Inhoud                         | `rhc-card__content`                                                   |
| Kop                            | `rhc-card__heading`                                                   |
| Subkop, beschrijving, metadata | `rhc-card__subheading`, `rhc-card__description`, `rhc-card__metadata` |
| Footer met link                | `rhc-card__footer`                                                    |

## Toegankelijkheid in de implementatie

- Kies `headingLevel` passend bij de koppenstructuur van de pagina; de standaard is 2 (WCAG 1.3.1).
- Een afbeelding die alleen sfeer geeft, krijgt `alt=""` en `presentation` (WCAG 1.1.1).
- Geef je zowel `href` als `linkLabel` mee, dan staan er twee links naar hetzelfde doel in de card. Gebruik `linkLabel` alleen als de extra link iets toevoegt.

## API Referentie

### Card

Overige HTML-attributen van het element worden doorgegeven.

| Prop           | Type                         | Default | Beschrijving                                     |
| -------------- | ---------------------------- | ------- | ------------------------------------------------ |
| `heading`      | `ReactNode`                  | -       | Kop van de card. Verplicht.                      |
| `headingLevel` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `2`     | Niveau van de kop.                               |
| `subheading`   | `ReactNode`                  | -       | Tekst onder de kop.                              |
| `description`  | `ReactNode`                  | -       | Korte beschrijving.                              |
| `metadata`     | `string`                     | -       | Metadata, zoals soort en datum.                  |
| `image`        | `ReactNode`                  | -       | Afbeelding boven de inhoud, meestal een `Image`. |
| `href`         | `string`                     | -       | Maakt de kop een link naar deze URL.             |
| `target`       | `string`                     | -       | `target` van de link.                            |
| `title`        | `string`                     | -       | `title` van de link.                             |
| `linkLabel`    | `string`                     | -       | Tekst van een extra link onderaan de card.       |
| `children`     | `ReactNode`                  | -       | Extra inhoud onder de beschrijving.              |
