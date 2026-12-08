<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Data Summary Item component (Angular)

Het `div[rhc-data-summary-item]` is één gegeven in een [Data Summary](?path=/docs/rhc-data-summary--docs): een label, een waarde en eventueel een actie.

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
    </rhc-data-summary>
  `,
})
export class VoorbeeldComponent {}
```

### Gegevens met actie

```html
<div rhc-data-summary-item actionLabel="Wijzig naam" href="/gegevens/naam/" key="Naam" value="J. Jansen"></div>
```

### Eigen inhoud

Heb je opmaak nodig in de waarde, geef dan zelf de `<dt>` en `<dd>` mee.

```html
<div rhc-data-summary-item>
  <dt class="rhc-data-summary__item-key">Adres</dt>
  <dd class="rhc-data-summary__item-value">Straat 1<br />1234 AB Plaats</dd>
</div>
```

## Toegankelijkheid in de implementatie

- De gegevens staan in een `<dl>` met `<dt>` en `<dd>`; schermlezers koppelen zo label en waarde (WCAG 1.3.1).
- Een actie-link met alleen "Wijzigen" is buiten de context onduidelijk. Zet het gegeven in `actionLabel`, bijvoorbeeld "Wijzig e-mailadres" (WCAG 2.4.4 en 2.4.9).
- Laat een lege waarde niet leeg; schrijf bijvoorbeeld "Niet ingevuld" (WCAG 1.3.1).

## API Referentie

### DataSummaryItemComponent

Selector: `div[rhc-data-summary-item]`. Rendert `<dt>` en `<dd>`, en een `<dd>` met een link als `href` en `actionLabel` er allebei zijn. Geef je eigen inhoud mee, dan vervangt die de standaardinhoud.

| Input         | Type                                                           | Default   | Beschrijving             |
| ------------- | -------------------------------------------------------------- | --------- | ------------------------ |
| `key`         | `string`                                                       | `''`      | Het label.               |
| `value`       | `string`                                                       | `''`      | De waarde.               |
| `href`        | `string`                                                       | -         | Doel van de actie-link.  |
| `actionLabel` | `string`                                                       | -         | Tekst van de actie-link. |
| `target`      | `'_self' \| '_blank' \| '_parent' \| '_top' \| '_unfencedTop'` | `'_self'` | Waar de link opent.      |
