<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Paragraph component

De `Paragraph` rendert een `<p>` met de typografie van de huisstijl. De component bouwt op de Paragraph van NL Design System (candidate).

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/paragraph-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Paragraph } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => <Paragraph>Op deze pagina leest u hoe u een vergunning aanvraagt.</Paragraph>;
```

### Alinea

Gebruik één `Paragraph` per alinea. Voeg geen lege paragrafen toe voor witruimte; de ruimte tussen alinea's komt uit de design tokens.

```tsx
<>
  <Paragraph>U kunt de vergunning online aanvragen. Dat duurt ongeveer 15 minuten.</Paragraph>
  <Paragraph>Houd uw DigiD bij de hand.</Paragraph>
</>
```

### Inleiding (lead)

Met `purpose="lead"` maak je een inleidende alinea, meestal direct onder de H1. Gebruik er maximaal één per pagina.

```tsx
<Paragraph purpose="lead">Iedereen die in Nederland woont, kan een paspoort aanvragen bij de gemeente.</Paragraph>
```

## Toegankelijkheid in de implementatie

- De component rendert een `<p>`. Zet geen koppen, lijsten of andere blokelementen in een `Paragraph`; dat is ongeldige HTML (WCAG 1.3.1).
- Een lead is alleen visueel groter. Gebruik `purpose="lead"` dus niet in plaats van een kop (WCAG 1.3.1 en 2.4.6).
- Gebruik `<strong>` en `<em>` voor nadruk in de tekst, niet `<b>` of `<i>` en niet alleen kleur (WCAG 1.4.1).
- Zet geen lege `Paragraph` neer voor witruimte: schermlezers lezen die soms voor als "leeg".

## API Referentie

### Paragraph

Overige HTML-attributen worden doorgegeven aan de `<p>`.

| Prop        | Type     | Default | Beschrijving                                     |
| ----------- | -------- | ------- | ------------------------------------------------ |
| `purpose`   | `'lead'` | -       | Maakt de alinea een inleiding met grotere tekst. |
| `className` | `string` | -       | Extra CSS-classes.                               |
