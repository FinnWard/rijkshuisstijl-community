<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Image component (Angular)

De `img[rhc-image]` is een attribuut-component op een gewone `<img>`. De afbeelding wordt nooit breder dan de container.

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
import { ImageComponent } from '@rijkshuisstijl-community/components-angular';

@Component({
  selector: 'app-voorbeeld',
  imports: [ImageComponent],
  template: ` <img rhc-image alt="Een balie in het gemeentehuis" height="400" src="/balie.jpg" width="600" /> `,
})
export class VoorbeeldComponent {}
```

### Afbeelding met informatie

Beschrijf in `alt` wat de afbeelding laat zien en waarom die er staat.

### Decoratieve afbeelding

Een decoratieve afbeelding krijgt een lege `alt`.

```html
<img rhc-image alt="" src="/sfeerbeeld.jpg" />
```

## Toegankelijkheid in de implementatie

- Elke `<img>` heeft een `alt`. Leeg voor decoratie, anders een beschrijving (WCAG 1.1.1).
- Geef `width` en `height` mee, zodat de pagina niet verspringt tijdens het laden.
- Gebruik geen afbeeldingen van tekst (WCAG 1.4.5).

## API Referentie

### ImageComponent

Selector: `img[rhc-image]`. Geen inputs. Alle attributen van `<img>` blijven werken.
