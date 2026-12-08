<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Hero component

De `Hero` is een opvallend blok bovenaan een pagina met een grote afbeelding, en een kop met bijschrift of eigen inhoud. Hij rendert een `<section>`.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/hero-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Hero } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Hero
    heading="Werken bij de Rijksoverheid"
    headingLevel={1}
    imageAlt=""
    imagePresentation
    imageSrc="/tulpen.jpg"
    subHeading="Bekijk de vacatures"
  />
);
```

### Hero met kop en bijschrift

Een `subHeading` kan alleen samen met een `heading`. Kies `headingLevel` passend bij de pagina; de standaard is 3.

```tsx
<Hero
  heading="Werken bij de Rijksoverheid"
  headingAppearanceLevel={2}
  headingLevel={1}
  imageAlt=""
  imagePresentation
  imageSrc="/tulpen.jpg"
  subHeading="Bekijk de vacatures"
/>
```

### Hero met eigen inhoud

Children worden op de afbeelding getoond, bijvoorbeeld een `LinkListCard`.

```tsx
import { Hero, LinkListCard, LinkListLink } from '@rijkshuisstijl-community/components-react';

export const MetEigenInhoud = () => (
  <Hero imageAlt="" imagePresentation imageSrc="/tulpen.jpg">
    <LinkListCard heading="Direct regelen" headingLevel={2}>
      <LinkListLink href="/huurtoeslag/">Huurtoeslag aanvragen</LinkListLink>
      <LinkListLink href="/wijzigen/">Wijziging doorgeven</LinkListLink>
    </LinkListCard>
  </Hero>
);
```

### Tekst aan de andere kant

Met `textAlign="end"` staat de tekst aan de andere kant. Met `borderRadiusCorner` kies je welke hoek van het tekstblok is afgerond.

```tsx
<Hero
  borderRadiusCorner="start-end"
  heading="Werken bij de Rijksoverheid"
  imageAlt=""
  imagePresentation
  imageSrc="/tulpen.jpg"
  textAlign="end"
/>
```

### Andere beeldverhouding

```tsx
<Hero aspectRatio="4 / 3" heading="Werken bij de Rijksoverheid" imageAlt="" imagePresentation imageSrc="/tulpen.jpg" />
```

## Anatomie

| Element      | Class                                                                             |
| ------------ | --------------------------------------------------------------------------------- |
| Section      | `rhc-hero`, met modifiers voor `textAlign`, `aspectRatio` en `borderRadiusCorner` |
| Afbeelding   | `rhc-hero__image`                                                                 |
| Tekstblok    | `rhc-hero__message` met `rhc-hero__heading` en `rhc-hero__sub-heading`            |
| Eigen inhoud | `rhc-hero__children`                                                              |

## Toegankelijkheid in de implementatie

- Gebruik de `heading`-prop in plaats van een eigen kopelement in de children, zodat de kop de juiste stijl en structuur krijgt.
- Een afbeelding die alleen sfeer geeft, krijgt `imageAlt=""` en `imagePresentation`. Geeft de afbeelding informatie, beschrijf die dan in `imageAlt` (WCAG 1.1.1).
- Controleer het contrast van tekst op de afbeelding, ook bij een andere uitsnede op kleine schermen (WCAG 1.4.3).
- Een `<section>` zonder naam is geen landmark. Wil je dat wel, geef de hero dan `aria-labelledby`.

## API Referentie

### Hero

Overige HTML-attributen van het element worden doorgegeven.

| Prop                     | Type                                                       | Default        | Beschrijving                                         |
| ------------------------ | ---------------------------------------------------------- | -------------- | ---------------------------------------------------- |
| `imageSrc`               | `string`                                                   | -              | De afbeelding. Verplicht.                            |
| `imageAlt`               | `string`                                                   | -              | Alternatieve tekst van de afbeelding.                |
| `imagePresentation`      | `boolean`                                                  | -              | Markeer de afbeelding als decoratief.                |
| `heading`                | `ReactNode`                                                | -              | Kop op de afbeelding.                                |
| `subHeading`             | `ReactNode`                                                | -              | Bijschrift onder de kop; alleen samen met `heading`. |
| `headingLevel`           | `1 \| 2 \| 3 \| 4 \| 5`                                    | `3`            | Niveau van de kop.                                   |
| `headingAppearanceLevel` | `1 \| 2 \| 3 \| 4 \| 5`                                    | `headingLevel` | Uiterlijk van de kop.                                |
| `textAlign`              | `'start' \| 'end'`                                         | `'start'`      | Kant van het tekstblok.                              |
| `borderRadiusCorner`     | `'start-start' \| 'start-end' \| 'end-start' \| 'end-end'` | -              | Afgeronde hoek van het tekstblok.                    |
| `aspectRatio`            | `'16 / 9' \| '1 / 1' \| '4 / 3'`                           | `'16 / 9'`     | Beeldverhouding van de afbeelding.                   |
| `children`               | `ReactNode`                                                | -              | Eigen inhoud op de afbeelding.                       |
