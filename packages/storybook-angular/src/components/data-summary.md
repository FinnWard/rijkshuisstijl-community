<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Data Summary component (Angular)

De `rhc-data-summary` toont gegevens als label en waarde, bijvoorbeeld als samenvatting voor het versturen van een formulier. De items zijn `div[rhc-data-summary-item]`.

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
import { DataSummaryComponent, DataSummaryItemComponent } from '@rijkshuisstijl-community/components-angular';

@Component({
  selector: 'app-voorbeeld',
  imports: [DataSummaryComponent, DataSummaryItemComponent],
  template: `
    <rhc-data-summary>
      <div rhc-data-summary-item key="Naam" value="J. Jansen"></div>
      <div rhc-data-summary-item key="E-mailadres" value="j.jansen@example.com"></div>
    </rhc-data-summary>
  `,
})
export class VoorbeeldComponent {}
```

### Gegevens onder elkaar

`appearance="Column"` is de standaard: het label staat boven de waarde.

### Gegevens in rijen

```html
<rhc-data-summary appearance="Row">…</rhc-data-summary>
```

### Gegevens met actie

```html
<div
  rhc-data-summary-item
  actionLabel="Wijzig e-mailadres"
  href="/gegevens/email/"
  key="E-mailadres"
  value="j.jansen@example.com"
></div>
```

### Gegevens zonder actie

Laat `href` en `actionLabel` weg; dan is er geen actie-kolom.

## Toegankelijkheid in de implementatie

- De gegevens staan in een `<dl>` met `<dt>` en `<dd>`; schermlezers koppelen zo label en waarde (WCAG 1.3.1).
- Een actie-link met alleen "Wijzigen" is buiten de context onduidelijk. Zet het gegeven in `actionLabel`, bijvoorbeeld "Wijzig e-mailadres" (WCAG 2.4.4 en 2.4.9).
- Laat een lege waarde niet leeg; schrijf bijvoorbeeld "Niet ingevuld" (WCAG 1.3.1).

## API Referentie

### DataSummaryComponent

Selector: `rhc-data-summary`. De items komen in een `<dl>`.

| Input        | Type                | Default    | Beschrijving                                    |
| ------------ | ------------------- | ---------- | ----------------------------------------------- |
| `appearance` | `'Column' \| 'Row'` | `'Column'` | Labels en waarden onder elkaar of naast elkaar. |

### DataSummaryItemComponent

Selector: `div[rhc-data-summary-item]`. Rendert `<dt>` en `<dd>`, en een `<dd>` met een link als `href` en `actionLabel` er allebei zijn. Geef je eigen inhoud mee, dan vervangt die de standaardinhoud.

| Input         | Type                                                           | Default   | Beschrijving             |
| ------------- | -------------------------------------------------------------- | --------- | ------------------------ |
| `key`         | `string`                                                       | `''`      | Het label.               |
| `value`       | `string`                                                       | `''`      | De waarde.               |
| `href`        | `string`                                                       | -         | Doel van de actie-link.  |
| `actionLabel` | `string`                                                       | -         | Tekst van de actie-link. |
| `target`      | `'_self' \| '_blank' \| '_parent' \| '_top' \| '_unfencedTop'` | `'_self'` | Waar de link opent.      |
