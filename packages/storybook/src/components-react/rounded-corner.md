<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Rounded Corner component

`RoundedCorner` is een hulpcomponent die één afgeronde hoek toevoegt aan een blok, zoals de huisstijl dat bij veel componenten gebruikt. De inhoud geef je zelf mee.

Voeg de hoek niet zomaar overal toe: de [styleguide van de officiële rijkshuisstijl](https://www.rijkshuisstijl.nl/publiek/modules/product/DigitalStyleGuide/default/index.aspx?ItemId=10517) zegt wanneer een hoek past.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/rounded-corner-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

`position` is verplicht. Zonder `size` wordt de volledige lint-breedte gebruikt.

```tsx
import { Paragraph, RoundedCorner } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <RoundedCorner position="start-start">
    <Paragraph>Inhoud met een afgeronde hoek linksboven.</Paragraph>
  </RoundedCorner>
);
```

### Grootte en positie

`size` kiest de straal (`sm`, `md` of `lg`); `position` kiest de hoek met logische richtingen, dus ook goed voor talen die van rechts naar links lopen.

```tsx
<RoundedCorner position="end-end" size="lg">
  …
</RoundedCorner>
```

### Ander element

Met `as` kies je het HTML-element, zodat de semantiek klopt.

```tsx
<RoundedCorner as="section" aria-labelledby="nieuws-kop" position="start-end" size="sm">
  <Heading id="nieuws-kop" level={2}>
    Nieuws
  </Heading>
</RoundedCorner>
```

### Eigen straal

Met `overwriteTokens` zet je de design tokens voor één instantie. Laat `size` dan weg, anders wint de class.

```tsx
<RoundedCorner overwriteTokens={{ '--rhc-rounded-corner-border-radius': '12px' }} position="start-start">
  …
</RoundedCorner>
```

## CSS-classes en design tokens

| Class                                       | Beschrijving                                        |
| ------------------------------------------- | --------------------------------------------------- |
| `.rhc-rounded-corner`                       | Altijd nodig. Zet de CSS-variabelen en wat padding. |
| `.rhc-rounded-corner--position-start-start` | Hoek linksboven (bij links-naar-rechts).            |
| `.rhc-rounded-corner--position-start-end`   | Hoek rechtsboven.                                   |
| `.rhc-rounded-corner--position-end-start`   | Hoek linksonder.                                    |
| `.rhc-rounded-corner--position-end-end`     | Hoek rechtsonder.                                   |
| `.rhc-rounded-corner--size-sm`              | Halve lint-breedte (`--rhc-size-half-lint`, 24px).  |
| `.rhc-rounded-corner--size-md`              | Hele lint-breedte (`--rhc-size-lint`, 48px).        |
| `.rhc-rounded-corner--size-lg`              | Twee lint-breedtes (`--rhc-size-2-lint`, 96px).     |

| Token                                | Beschrijving                                                                                |
| ------------------------------------ | ------------------------------------------------------------------------------------------- |
| `--rhc-rounded-corner-border-radius` | Grootte van de hoek. Leeg: de size-class bepaalt het, en zonder class de hele lint-breedte. |
| `--rhc-rounded-corner-overflow`      | Overflow-gedrag. Leeg: `hidden`, zodat alles achter de hoek verborgen is.                   |

## Toegankelijkheid in de implementatie

- De hoek is alleen decoratie en heeft geen betekenis voor hulpsoftware.
- De component zet standaard `overflow: hidden`. Controleer dat er geen focusrand of inhoud wegvalt, vooral bij 200% en 400% zoom (WCAG 1.4.4, 1.4.10 en 2.4.7).
- Kies met `as` een element dat past bij de inhoud, bijvoorbeeld `section` of `article` (WCAG 1.3.1).

## API Referentie

### RoundedCorner

Overige attributen worden doorgegeven aan het element uit `as`.

| Prop              | Type                                                       | Default | Beschrijving                                                  |
| ----------------- | ---------------------------------------------------------- | ------- | ------------------------------------------------------------- |
| `position`        | `'start-start' \| 'start-end' \| 'end-start' \| 'end-end'` | -       | Verplicht. Welke hoek wordt afgerond.                         |
| `size`            | `'sm' \| 'md' \| 'lg'`                                     | -       | Grootte van de hoek: een halve, hele of dubbele lint-breedte. |
| `as`              | `ElementType`                                              | `'div'` | Het element of de component die wordt gerenderd.              |
| `overwriteTokens` | `{ '--rhc-rounded-corner-border-radius'?: string }`        | -       | Overschrijft design tokens via inline style.                  |
| `className`       | `string`                                                   | -       | Extra CSS-classes.                                            |
