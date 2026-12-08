<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Icon component (Angular)

De `rhc-icon` zet een icoon dat je zelf meegeeft, meestal een `<svg>`, in een `<span class="utrecht-icon">`. Zo krijgt het icoon de grootte en kleur van de huisstijl.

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
import { IconComponent } from '@rijkshuisstijl-community/components-angular';

@Component({
  selector: 'app-voorbeeld',
  imports: [IconComponent],
  template: `
    <rhc-icon>
      <svg aria-hidden="true" viewBox="0 0 24 24">…</svg>
    </rhc-icon>
  `,
})
export class VoorbeeldComponent {}
```

### Icoon bij tekst

Een icoon naast tekst is decoratief: geef de `<svg>` `aria-hidden="true"`.

```html
<rhc-link href="/agenda/">
  <rhc-icon><svg aria-hidden="true">…</svg></rhc-icon>
  Agenda
</rhc-link>
```

### Eigen icoon

Geef een eigen `<svg>` mee met `fill="currentColor"` of `stroke="currentColor"`, dan volgt het icoon de tekstkleur.

### Icoon uit een andere set

Je kunt elke icon-component in `rhc-icon` zetten, bijvoorbeeld `angular-tabler-icons`.

```html
<rhc-icon><i-tabler name="home" /></rhc-icon>
```

## Toegankelijkheid in de implementatie

- De component zet zelf geen `aria-hidden` en geen naam. Decoratieve iconen krijgen `aria-hidden="true"` op de `<svg>` (WCAG 1.1.1).
- Een icoon dat betekenis heeft zonder tekst ernaast, krijgt `role="img"` en een `aria-label` op de `<svg>` (WCAG 1.1.1).
- Iconen die informatie geven, hebben genoeg contrast met de achtergrond (WCAG 1.4.11).

## API Referentie

### IconComponent

Selector: `rhc-icon`. Geen inputs; de inhoud is het icoon.
