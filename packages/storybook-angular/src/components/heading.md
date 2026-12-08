<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Heading component (Angular)

De `rhc-heading` rendert een kop van `<h1>` tot en met `<h5>`. Het niveau en het uiterlijk stel je los van elkaar in.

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
import { HeadingComponent } from '@rijkshuisstijl-community/components-angular';

@Component({
  selector: 'app-voorbeeld',
  imports: [HeadingComponent],
  template: ` <rhc-heading [level]="1">Paspoort aanvragen</rhc-heading> `,
})
export class VoorbeeldComponent {}
```

### Koppenstructuur

Begin met één `level` 1 en sla geen niveaus over.

```html
<rhc-heading [level]="1">Paspoort aanvragen</rhc-heading>
<rhc-heading [level]="2">Wat neemt u mee?</rhc-heading>
<rhc-heading [level]="3">Pasfoto</rhc-heading>
```

### Kopniveau los van het uiterlijk

Met `appearanceLevel` ziet een kop eruit als een ander niveau, zonder de structuur te veranderen.

```html
<rhc-heading [appearanceLevel]="4" [level]="2">Gerelateerde onderwerpen</rhc-heading>
```

## Toegankelijkheid in de implementatie

- `level` bepaalt het HTML-element en dus de structuur voor schermlezers; `appearanceLevel` alleen het uiterlijk (WCAG 1.3.1 en 2.4.6).
- Gebruik een kop niet om tekst groter of vet te maken.
- Er is nog geen niveau 6.

## API Referentie

### HeadingComponent

Selector: `rhc-heading`.

| Input             | Type                    | Default | Beschrijving                                 |
| ----------------- | ----------------------- | ------- | -------------------------------------------- |
| `level`           | `1 \| 2 \| 3 \| 4 \| 5` | -       | Verplicht. Het HTML-niveau van de kop.       |
| `appearanceLevel` | `1 \| 2 \| 3 \| 4 \| 5` | -       | Het uiterlijk; standaard gelijk aan `level`. |
