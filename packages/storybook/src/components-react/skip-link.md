<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Skip Link component

De `SkipLink` is een link naar een andere plek op dezelfde pagina, meestal de hoofdinhoud. Hij is pas zichtbaar als hij focus krijgt. De component bouwt op de Skip Link van NL Design System (candidate).

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/skip-link-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { SkipLink } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => <SkipLink href="#main">Ga direct naar de inhoud</SkipLink>;
```

### Skip link naar de inhoud

Zet de skip link als eerste element in de `<body>`, vóór de `PageHeader`. Zet hem in een `<div>` of `<p>`, niet in een `<nav>`. Het doel heeft een `id`; geef het ook `tabIndex={-1}` als het geen focusbaar element is, zodat de focus echt verplaatst.

```tsx
import { PageHeader, SkipLink } from '@rijkshuisstijl-community/components-react';

export const Pagina = () => (
  <body>
    <div>
      <SkipLink href="#main">Ga direct naar de inhoud</SkipLink>
    </div>
    <PageHeader>…</PageHeader>
    <main id="main" tabIndex={-1}>
      …
    </main>
  </body>
);
```

### Meerdere skip links

Maak skip links naar maximaal drie onderdelen, in deze volgorde: de hoofdinhoud, de hoofdnavigatie en het zoekformulier.

```tsx
<div>
  <SkipLink href="#main">Ga direct naar de inhoud</SkipLink>
  <SkipLink href="#hoofdnavigatie">Ga naar de hoofdnavigatie</SkipLink>
  <SkipLink href="#zoeken">Ga naar zoeken</SkipLink>
</div>
```

## Toegankelijkheid in de implementatie

- De skip link is het eerste focusbare element van de pagina en staat op elke pagina op dezelfde plek (WCAG 2.4.1 en 3.2.3).
- Hij wordt zichtbaar bij focus en heeft dan genoeg contrast met de achtergrond (WCAG 1.4.3, 2.4.7 en 2.4.11).
- Het doel bestaat en kan focus krijgen; anders springt de focus niet mee (WCAG 2.4.3).
- Zet skip links niet in een `<nav>`: dan moeten gebruikers die landmark eerst overslaan.
- Zorg dat het doel na het springen niet achter een vaste (sticky) header valt. Gebruik bijvoorbeeld `scroll-padding-top` (WCAG 2.4.11).

## API Referentie

### SkipLink

Overige HTML-attributen worden doorgegeven aan de `<a>`.

| Prop        | Type                     | Default | Beschrijving                                                 |
| ----------- | ------------------------ | ------- | ------------------------------------------------------------ |
| `href`      | `string`                 | -       | Verplicht. Een fragment naar het doel, bijvoorbeeld `#main`. |
| `children`  | `ReactNode`              | -       | De linktekst.                                                |
| `className` | `string`                 | -       | Extra CSS-classes.                                           |
| `ref`       | `Ref<HTMLAnchorElement>` | -       | Ref naar de `<a>`.                                           |
