<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Separator component

De `Separator` rendert een `<hr>`: een thematische scheiding tussen twee delen van de inhoud. De component bouwt op de Separator van Utrecht. Ook bekend als "divider" of "horizontal rule".

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/separator-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Separator } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => <Separator />;
```

### Scheidingslijn tussen onderwerpen

Zet de `Separator` tussen twee onderwerpen die geen eigen kop hebben. Met `invisible` blijft de scheiding in de HTML, maar is de lijn niet zichtbaar.

```tsx
<>
  <Paragraph>Over het eerste onderwerp.</Paragraph>
  <Separator />
  <Paragraph>Over een ander onderwerp.</Paragraph>
</>
```

## Toegankelijkheid in de implementatie

- Een `<hr>` heeft de rol `separator`; sommige schermlezers lezen die voor. Gebruik de component dus alleen voor een echte inhoudelijke scheiding, niet als versiering (WCAG 1.3.1).
- Gebruik voor decoratieve lijnen CSS, bijvoorbeeld een border.
- Heeft het nieuwe deel een kop, dan is die kop meestal genoeg en is een `Separator` niet nodig.

## API Referentie

### Separator

Overige HTML-attributen worden doorgegeven aan de `<hr>`.

| Prop        | Type                 | Default | Beschrijving                                              |
| ----------- | -------------------- | ------- | --------------------------------------------------------- |
| `invisible` | `boolean`            | `false` | Verbergt de lijn visueel; de scheiding blijft in de HTML. |
| `className` | `string`             | -       | Extra CSS-classes.                                        |
| `ref`       | `Ref<HTMLHRElement>` | -       | Ref naar de `<hr>`.                                       |
