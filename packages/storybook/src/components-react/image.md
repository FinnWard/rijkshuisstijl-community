<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Image component

De `Image` rendert een `<img>` die nooit breder of hoger wordt dan zijn container. Je moet kiezen: een alternatieve tekst met `alt`, of `presentation` voor een decoratieve afbeelding.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/image-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Image } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Image alt="Bollenveld met rijen rode, paarse en witte tulpen" height={763} src="/tulpen.jpg" width={640} />
);
```

### Afbeelding met informatie

Beschrijf in `alt` wat de afbeelding betekent in de context van de pagina. Geef `width` en `height` mee, zodat de pagina niet verspringt tijdens het laden.

```tsx
<Image
  alt="Grafiek: de huurtoeslag stijgt van 2023 tot 2026 elk jaar met ongeveer 5 procent"
  height={480}
  src="/grafiek.png"
  width={640}
/>
```

### Decoratieve afbeelding

`presentation` zet `alt=""` en `role="presentation"`, zodat schermlezers de afbeelding overslaan.

```tsx
<Image height={480} presentation src="/tulpen.jpg" width={640} />
```

## Toegankelijkheid in de implementatie

- Geef elke afbeelding `alt` of `presentation` (WCAG 1.1.1).
- Gebruik geen `title` op een afbeelding: sommige browsers tonen een tooltip die de afbeelding bedekt, bijvoorbeeld een QR-code.
- Gebruik geen afbeelding van tekst als je de tekst ook als HTML kunt tonen (WCAG 1.4.5).

## API Referentie

### Image

Overige attributen van `<img>`, zoals `width`, `height` en `loading`, worden doorgegeven.

| Prop           | Type      | Default | Beschrijving                                                     |
| -------------- | --------- | ------- | ---------------------------------------------------------------- |
| `src`          | `string`  | -       | Bron van de afbeelding.                                          |
| `alt`          | `string`  | -       | Alternatieve tekst. Verplicht als `presentation` niet aan staat. |
| `presentation` | `boolean` | `false` | Decoratieve afbeelding.                                          |
