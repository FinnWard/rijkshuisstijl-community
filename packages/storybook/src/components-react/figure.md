<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Figure component

De `Figure` rendert een `<figure>` met een afbeelding of ander beeld, en een optioneel bijschrift met `FigureCaption`.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/figure-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Figure, FigureCaption, Image } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Figure>
    <Image alt="Bollenveld met rijen rode, paarse en witte tulpen" src="/tulpen.jpg" />
    <FigureCaption>Tulpenvelden bij Lisse in april.</FigureCaption>
  </Figure>
);
```

### Afbeelding met bijschrift

Met `RoundedCorner` geef je één hoek van de afbeelding de afgeronde vorm uit de Rijkshuisstijl.

```tsx
import { Figure, FigureCaption, Image, RoundedCorner } from '@rijkshuisstijl-community/components-react';

export const MetRondeHoek = () => (
  <Figure>
    <RoundedCorner position="start-start" size="md">
      <Image alt="Bollenveld met rijen rode, paarse en witte tulpen" src="/tulpen.jpg" />
    </RoundedCorner>
    <FigureCaption>Tulpenvelden bij Lisse in april.</FigureCaption>
  </Figure>
);
```

## Toegankelijkheid in de implementatie

- `<figcaption>` wordt de toegankelijke naam van de `<figure>`. Het bijschrift vervangt de alternatieve tekst van de afbeelding niet: geef de afbeelding zelf ook een `alt` (WCAG 1.1.1).
- Herhaal het bijschrift niet letterlijk in de `alt`.

## API Referentie

### Figure

Overige HTML-attributen van het element worden doorgegeven.

| Prop       | Type        | Default | Beschrijving                      |
| ---------- | ----------- | ------- | --------------------------------- |
| `children` | `ReactNode` | -       | Het beeld en een `FigureCaption`. |

### FigureCaption

Rendert een `<figcaption>`.
