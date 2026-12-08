<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Link component

De `Link` rendert een `<a>`. Hij is gebaseerd op de Link candidate van NL Design System. Met `inline` past de link zich aan voor gebruik in lopende tekst.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/link-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Link } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => <Link href="/huurtoeslag/">Huurtoeslag</Link>;
```

### Link in lopende tekst

Gebruik `inline` voor een link in een alinea. Een link in lopende tekst heeft geen icoon.

```tsx
import { Link, Paragraph } from '@rijkshuisstijl-community/components-react';

export const InTekst = () => (
  <Paragraph>
    Lees meer over de{' '}
    <Link href="/huurtoeslag/voorwaarden/" inline>
      voorwaarden voor huurtoeslag
    </Link>
    .
  </Paragraph>
);
```

### Losse link

```tsx
<Link href="/contact/">Neem contact met ons op</Link>
```

### Link met icoon

Een icoon kan voor of na de tekst staan, alleen bij een losse link.

```tsx
<Link href="https://www.belastingdienst.nl/">
  Belastingdienst <Icon aria-hidden icon="externe-link" />
</Link>
```

### Link naar een bestand

Noem het type en de grootte van het bestand in de linktekst.

```tsx
<Link download href="/brochure.pdf">
  <Icon aria-hidden icon="downloaden" /> Brochure huurtoeslag (PDF, 2 MB)
</Link>
```

## Toegankelijkheid in de implementatie

- De linktekst beschrijft het doel van de link, ook zonder de tekst eromheen (WCAG 2.4.4).
- Gebruik `current` (wordt `aria-current`) voor een link naar de huidige pagina, bijvoorbeeld in een navigatie.
- Geef een link altijd een `href`. Een actie zonder URL is een `Button`.
- Opent de link in een nieuw venster of is het een andere taal, vermeld dat dan in de tekst, of zet `lang` op de link (WCAG 3.1.2 en 3.2.5).
- De focusstijl mag je niet weghalen (WCAG 2.4.7).
- Een icoon in een link in lopende tekst wordt niet ondersteund: het icoon heeft `display: inline-flex` nodig, en dat werkt niet goed in een alinea.

## API Referentie

### Link

Overige attributen van `<a>` worden doorgegeven.

| Prop        | Type                             | Default | Beschrijving                                         |
| ----------- | -------------------------------- | ------- | ---------------------------------------------------- |
| `href`      | `string`                         | -       | Doel van de link. Verplicht.                         |
| `inline`    | `boolean`                        | `false` | De link staat in lopende tekst.                      |
| `current`   | `AriaAttributes['aria-current']` | -       | Markeer de link als huidige pagina, stap of locatie. |
| `inlineBox` | `boolean`                        | `false` | Houd de link bij elkaar op één regel.                |
| `children`  | `ReactNode`                      | -       | Tekst van de link.                                   |
