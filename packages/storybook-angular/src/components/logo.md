<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Logo component (Angular)

De `figure[rhc-logo]` is het logo van de organisatie: een beeldmerk dat je zelf meegeeft, met de naam en eventueel een ondertitel.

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
import { IconComponent, LogoComponent } from '@rijkshuisstijl-community/components-angular';

@Component({
  selector: 'app-voorbeeld',
  imports: [IconComponent, LogoComponent],
  template: `
    <figure organisation="Ministerie van Binnenlandse Zaken" rhc-logo>
      <rhc-icon><svg aria-hidden="true">…</svg></rhc-icon>
    </figure>
  `,
})
export class VoorbeeldComponent {}
```

### Logo met naam van de organisatie

`organisation` is verplicht en verschijnt naast het beeldmerk.

### Logo als link naar de homepage

Zet het logo in een `<a>`.

```html
<a href="/">
  <figure organisation="Ministerie van Binnenlandse Zaken" rhc-logo>…</figure>
</a>
```

### Logo met ondertitel

```html
<figure organisation="Ministerie van Binnenlandse Zaken" rhc-logo subtitle="Directie Digitale Overheid">…</figure>
```

### Nog niet in Angular

Een logo zonder naam van de organisatie kan nog niet: `organisation` is verplicht.

## Toegankelijkheid in de implementatie

- De naam van de organisatie is tekst, dus schermlezers lezen die voor. Het beeldmerk is decoratief: geef de `<svg>` `aria-hidden="true"` (WCAG 1.1.1).
- Als link naar de homepage is de naam van de link de naam van de organisatie. Dat is voldoende (WCAG 2.4.4).

## API Referentie

### LogoComponent

Selector: `figure[rhc-logo]`. De inhoud is het beeldmerk.

| Input          | Type             | Default | Beschrijving                           |
| -------------- | ---------------- | ------- | -------------------------------------- |
| `organisation` | `string`         | -       | Verplicht. De naam van de organisatie. |
| `subtitle`     | `string \| null` | -       | Ondertitel onder de naam.              |
