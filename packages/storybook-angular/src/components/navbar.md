<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Navigation Bar component (Angular)

De `rhc-navbar` is een navigatiebalk met links. De items zijn `li[rhc-navbar-item]`; met de directives `rhcHeadingItem` en `rhcEndItem` zet je een item aan het begin of aan het einde van de balk.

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
import { NavbarComponent, NavbarItemComponent } from '@rijkshuisstijl-community/components-angular';

@Component({
  selector: 'app-voorbeeld',
  imports: [NavbarComponent, NavbarItemComponent],
  template: `
    <rhc-navbar>
      <li href="/" rhc-navbar-item>Home</li>
      <li href="/nieuws/" rhc-navbar-item>Nieuws</li>
      <li href="/contact/" rhc-navbar-item>Contact</li>
    </rhc-navbar>
  `,
})
export class VoorbeeldComponent {}
```

### Hoofdnavigatie

Zet de belangrijkste onderdelen van de website in de balk, in een vaste volgorde.

### Navigatie met identiteit

Met `rhcHeadingItem` komt een item als eerste in de balk, met de stijl van een kop. Importeer daarvoor `HeadingItemDirective`.

```html
<rhc-navbar>
  <li href="/" rhc-navbar-item rhcHeadingItem>Dataregister</li>
  <li href="/data/" rhc-navbar-item>Data</li>
</rhc-navbar>
```

### Navigatie met items aan het einde

Zet `[showEndItems]="true"` en geef de items `rhcEndItem`. Importeer daarvoor `EndItemDirective`.

```html
<rhc-navbar [showEndItems]="true">
  <li href="/" rhc-navbar-item>Home</li>
  <li href="/inloggen/" rhc-navbar-item rhcEndItem>Inloggen</li>
</rhc-navbar>
```

### Navigatie met iconen

Zet een `rhc-icon` met het attribuut `icon` in het item; die komt vóór de tekst.

```html
<li href="/zoeken/" rhc-navbar-item>
  <rhc-icon icon><svg aria-hidden="true">…</svg></rhc-icon>
  Zoeken
</li>
```

### Nog niet in Angular

Deze onderdelen van de React-component zijn er in Angular nog niet: de huidige pagina markeren, een naam voor de `<nav>`, het inklapmenu op smalle schermen en het megamenu. Zie de [Navigation Bar in React](https://rijkshuisstijl-community.nl/navigation-bar/) voor de richtlijnen.

## Toegankelijkheid in de implementatie

- De balk is een `<nav>` met de items in `<ul>`-lijsten (WCAG 1.3.1).
- Let op: de `<nav>` heeft nu geen `aria-label` en je kunt er geen meegeven. Staat er meer dan één navigatie op de pagina, dan zijn ze voor schermlezers niet uit elkaar te houden (WCAG 2.4.1).
- Let op: er is nog geen manier om de huidige pagina te markeren met `aria-current="page"` (WCAG 1.3.1 en 2.4.8).
- Iconen zijn decoratief; geef de `<svg>` `aria-hidden="true"` (WCAG 1.1.1).

## API Referentie

### NavbarComponent

Selector: `rhc-navbar`.

| Input          | Type      | Default | Beschrijving                            |
| -------------- | --------- | ------- | --------------------------------------- |
| `showEndItems` | `boolean` | `false` | Toont de lijst met items aan het einde. |

### NavbarItemComponent

Selector: `li[rhc-navbar-item]`. Rendert een link in het item. Een `rhc-icon` met het attribuut `icon` komt vóór de tekst.

| Input  | Type     | Default | Beschrijving                     |
| ------ | -------- | ------- | -------------------------------- |
| `href` | `string` | -       | Verplicht. Het doel van de link. |

### HeadingItemDirective

Selector: `[rhcHeadingItem]`. Zet het item als eerste in de balk, met de stijl van een kop.

### EndItemDirective

Selector: `[rhcEndItem]`. Zet het item in de lijst aan het einde; werkt alleen met `showEndItems`.
