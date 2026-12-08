<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Text Input component (Angular)

De `input[rhc-text-input]` is een attribuut-component op een gewone `<input>`. Hij voegt de styling en de ARIA-attributen voor de status toe. Het label voeg je zelf toe; voor een complete vraag gebruik je [Form Field Text Input](?path=/docs/rhc-angular-form-field-text-input--docs).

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
import { TextInputComponent } from '@rijkshuisstijl-community/components-angular';

@Component({
  selector: 'app-voorbeeld',
  imports: [TextInputComponent],
  template: `
    <label for="achternaam">Achternaam</label>
    <input id="achternaam" name="achternaam" rhc-text-input type="text" />
  `,
})
export class VoorbeeldComponent {}
```

### Tekstveld in een formulier

Het is een gewone `<input>`, dus `formControl` en `ngModel` werken direct.

```html
<label for="email">E-mailadres</label> <input [formControl]="email" id="email" rhc-text-input type="email" />
```

### Tekstveld met automatisch invullen

```html
<label for="postcode">Postcode</label>
<input autocomplete="postal-code" id="postcode" rhc-text-input spellcheck="false" />
```

### Verplicht tekstveld

`required` zet `aria-required` (validatie in Angular). `inputRequired` zet het HTML-attribuut `required` (validatie door de browser).

```html
<input [required]="true" id="voornaam" rhc-text-input />
```

### Ongeldig tekstveld

Met `invalid` krijgt het veld de foutstijl en `aria-invalid`. Koppel de foutmelding met `aria-describedby`.

```html
<p class="utrecht-form-field-error-message" id="bsn-fout">Vul een burgerservicenummer in van 9 cijfers.</p>
<input [invalid]="true" aria-describedby="bsn-fout" id="bsn" inputmode="numeric" rhc-text-input />
```

### Alleen-lezen en uitgeschakeld

```html
<input [readonly]="true" id="dossier" rhc-text-input value="2026-00123" />
```

## Toegankelijkheid in de implementatie

- Elk veld heeft een zichtbaar `<label for>` (WCAG 1.3.1, 2.5.3 en 3.3.2).
- Gebruik `autocomplete` bij persoonsgegevens (WCAG 1.3.5).
- `invalid` zet `aria-invalid`, maar geeft geen tekst. Toon de fout als tekst en koppel die met `aria-describedby` (WCAG 3.3.1).

## API Referentie

### TextInputComponent

Selector: `input[rhc-text-input]`. Alle attributen van `<input>` blijven werken.

| Input           | Type      | Default | Beschrijving                       |
| --------------- | --------- | ------- | ---------------------------------- |
| `invalid`       | `boolean` | `false` | Foutstijl en `aria-invalid`.       |
| `required`      | `boolean` | `false` | Zet `aria-required`.               |
| `inputRequired` | `boolean` | `false` | Zet het HTML-attribuut `required`. |
| `readonly`      | `boolean` | `false` | Alleen-lezen.                      |
| `disabled`      | `boolean` | `false` | Schakelt het veld uit.             |
