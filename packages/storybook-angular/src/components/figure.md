<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Figure component (Angular)

De `figure[rhc-figure]` is een `<figure>` met een afbeelding en een bijschrift. Het bijschrift is een `figcaption[rhc-figure-caption]`.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-angular @rijkshuisstijl-community/components-css @rijkshuisstijl-community/design-tokens
```

De Angular-componenten hebben geen eigen styling. Importeer in je globale stylesheet:

```css
@import '@rijkshuisstijl-community/design-tokens/dist/index.css';
@import '@rijkshuisstijl-community/components-css/dist/index.css';
```

Zet de class `rhc-theme` op een voorouder-element. De componenten zijn standalone: importeer ze in de `imports` van je eigen component. Zie de [README](?path=/docs/angular-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```ts
import { Component } from '@angular/core';
import { FigureComponent, FigureCaptionComponent, ImageComponent } from '@rijkshuisstijl-community/components-angular';

@Component({
  selector: 'app-voorbeeld',
  imports: [FigureComponent, FigureCaptionComponent, ImageComponent],
  template: `
    <figure rhc-figure>
      <img rhc-image alt="Kaart van Nederland met de provincies" src="/kaart.png" />
      <figcaption rhc-figure-caption>De twaalf provincies van Nederland.</figcaption>
    </figure>
  `,
})
export class VoorbeeldComponent {}
```

### Afbeelding met bijschrift

Met de radius-inputs rond je de hoeken van de afbeelding af, in pixels.

```html
<figure rhc-figure [borderStartStartRadius]="48">…</figure>
```

## Toegankelijkheid in de implementatie

- Het bijschrift is geen vervanging van de `alt`-tekst. De `alt` beschrijft de afbeelding, het bijschrift geeft context (WCAG 1.1.1).
- Herhaal de `alt`-tekst niet letterlijk in het bijschrift; schermlezers lezen beide voor.

## API Referentie

### FigureComponent

Selector: `figure[rhc-figure]`.

| Input                    | Type     | Default | Beschrijving                      |
| ------------------------ | -------- | ------- | --------------------------------- |
| `borderStartStartRadius` | `number` | -       | Afronding linksboven, in pixels.  |
| `borderStartEndRadius`   | `number` | -       | Afronding rechtsboven, in pixels. |
| `borderEndStartRadius`   | `number` | -       | Afronding linksonder, in pixels.  |
| `borderEndEndRadius`     | `number` | -       | Afronding rechtsonder, in pixels. |

### FigureCaptionComponent

Selector: `figcaption[rhc-figure-caption]`. Geen inputs.
