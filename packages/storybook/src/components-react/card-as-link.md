<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Card as Link component

De `CardAsLink` is een card die als geheel een link is. De card zelf is geen `<a>`: een link wordt met CSS over de hele card gelegd. Zo blijft de structuur van de inhoud behouden voor schermlezers.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/card-as-link-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { CardAsLink, Heading } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <CardAsLink
    description="Vanaf 1 januari veranderen de regels voor de huurtoeslag."
    heading={<Heading level={3}>Nieuwe regels voor huurtoeslag</Heading>}
    href="/nieuws/huurtoeslag/"
    linkLabel="Lees het nieuwsbericht"
  />
);
```

### Standaard card

In de standaardweergave is `linkLabel` de link die over de card valt. Zonder `linkLabel` heeft de card geen link.

```tsx
<CardAsLink
  description="Vanaf 1 januari veranderen de regels voor de huurtoeslag."
  heading={<Heading level={3}>Nieuwe regels voor huurtoeslag</Heading>}
  href="/nieuws/huurtoeslag/"
  imageAlt=""
  imagePresentation
  imageSrc="/tulpen.jpg"
  linkLabel="Lees het nieuwsbericht"
  metadata="12 december 2026"
/>
```

### Afbeelding over de volle breedte

Bij `full-bleed` is de link leeg. Geef daarom altijd `title` mee: dat wordt de toegankelijke naam van de link.

```tsx
<CardAsLink
  appearance="full-bleed"
  heading={<Heading level={3}>Werken bij de Rijksoverheid</Heading>}
  href="/werken-bij/"
  imageAlt=""
  imagePresentation
  imageSrc="/tulpen.jpg"
  title="Werken bij de Rijksoverheid"
/>
```

### Horizontale card

```tsx
<CardAsLink
  appearance="horizontal"
  heading={<Heading level={3}>Vacatures</Heading>}
  href="/vacatures/"
  imageAlt=""
  imagePresentation
  imageSrc="/tulpen.jpg"
  title="Vacatures"
/>
```

## Anatomie

```html
<div class="rhc-card-as-link rhc-card-as-link--full-bleed">
  <span class="rhc-card-as-link__anchor">
    <a aria-label="Werken bij de Rijksoverheid" href="/werken-bij/" title="Werken bij de Rijksoverheid"></a>
  </span>
  <div class="rhc-card-as-link__content">
    <div class="rhc-card-as-link__heading">…</div>
    <div class="rhc-card-as-link__description">…</div>
    <div class="rhc-card-as-link__metadata">…</div>
  </div>
  <img class="rhc-card-as-link__image" alt="" />
</div>
```

## Toegankelijkheid in de implementatie

- Zet de card nooit in een `<a>` en maak er geen `<a>` van: dan leest een schermlezer de hele inhoud voor als één link.
- Geef `heading` mee als `Heading` met het juiste `level`, zodat gebruikers op koppen kunnen navigeren (WCAG 1.3.1).
- `title` vult zowel het `title`- als het `aria-label`-attribuut van de link. Bij `full-bleed` en `horizontal` is dit de enige naam van de link (WCAG 2.4.4 en 4.1.2). Gebruik dezelfde tekst als de kop of een beschrijving van het doel.
- Een afbeelding die alleen sfeer geeft, krijgt `imageAlt=""` en `imagePresentation`.
- Zet geen andere links of buttons in de card, behalve via `button`; die krijgen een hogere `z-index` zodat ze klikbaar blijven.

## API Referentie

### CardAsLink

Overige HTML-attributen van het element worden doorgegeven.

| Prop                | Type                                        | Default     | Beschrijving                                            |
| ------------------- | ------------------------------------------- | ----------- | ------------------------------------------------------- |
| `appearance`        | `'default' \| 'full-bleed' \| 'horizontal'` | `'default'` | Weergave van de card.                                   |
| `heading`           | `ReactNode`                                 | -           | Kop van de card; geef een `Heading` mee. Verplicht.     |
| `href`              | `string`                                    | -           | Doel van de link. Verplicht.                            |
| `title`             | `string`                                    | -           | Toegankelijke naam en tooltip van de link.              |
| `target`            | `string`                                    | -           | `target` van de link.                                   |
| `description`       | `ReactNode`                                 | -           | Korte beschrijving.                                     |
| `metadata`          | `ReactNode`                                 | -           | Metadata, zoals een datum.                              |
| `imageSrc`          | `string`                                    | -           | Afbeelding; verplicht bij `full-bleed` en `horizontal`. |
| `imageAlt`          | `string`                                    | -           | Alternatieve tekst van de afbeelding.                   |
| `imagePresentation` | `boolean`                                   | -           | Markeer de afbeelding als decoratief.                   |
| `linkLabel`         | `string`                                    | -           | Alleen `default`: tekst van de link onderaan.           |
| `icon`              | `ReactNode`                                 | -           | Alleen `default`: icoon in de card.                     |
| `button`            | `ReactNode`                                 | -           | Alleen `default`: button in de footer.                  |
