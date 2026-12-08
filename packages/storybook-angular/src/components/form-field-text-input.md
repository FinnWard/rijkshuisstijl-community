<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Form Field Text Input component (Angular)

De `rhc-form-field-text-input` is een complete vraag: label, beschrijving, foutmelding en tekstveld. De component implementeert `ControlValueAccessor`, dus werkt met `formControl`, `formControlName` en `ngModel`.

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
import { FormFieldTextInputComponent, ReactiveFormsModule } from '@rijkshuisstijl-community/components-angular';

@Component({
  selector: 'app-voorbeeld',
  imports: [FormFieldTextInputComponent, ReactiveFormsModule],
  template: `
    <rhc-form-field-text-input [formControl]="achternaam" inputId="achternaam" label="Achternaam" name="achternaam" />
  `,
})
export class VoorbeeldComponent {}
```

### Tekstveld met label

`inputId` is verplicht: het koppelt het label aan het veld.

### Tekstveld met beschrijving

De beschrijving is alleen zichtbaar met `[showDescription]="true"`.

```html
<rhc-form-field-text-input
  [showDescription]="true"
  description="Zoals op uw paspoort"
  inputId="voornamen"
  label="Voornamen"
/>
```

### Tekstveld met foutmelding

De foutmelding is alleen zichtbaar als `invalid` waar is.

```html
<rhc-form-field-text-input
  [formControl]="email"
  [invalid]="email.invalid && email.touched"
  errorMessage="Vul een geldig e-mailadres in, bijvoorbeeld naam@example.com."
  autocomplete="email"
  inputId="email"
  label="E-mailadres"
  type="email"
/>
```

### Wachtwoord

```html
<rhc-form-field-text-input autocomplete="current-password" inputId="wachtwoord" label="Wachtwoord" type="password" />
```

### Alleen-lezen en uitgeschakeld

Gebruik `readonly` voor een waarde die mensen moeten kunnen lezen en kopiëren. Uitschakelen doe je via het formulier: `control.disable()`.

```html
<rhc-form-field-text-input [readonly]="true" inputId="dossier" label="Dossiernummer" value="2026-00123" />
```

## Toegankelijkheid in de implementatie

- Het label is een `<label for>` die met `inputId` aan het veld is gekoppeld (WCAG 1.3.1, 2.5.3 en 3.3.2).
- `required` zet `aria-required` (validatie in Angular); `inputRequired` zet het HTML-attribuut `required` (validatie door de browser).
- `invalid` zet `aria-invalid` en toont de foutmelding als tekst (WCAG 3.3.1).
- Let op: de beschrijving en de foutmelding zijn nu niet met `aria-describedby` aan het veld gekoppeld. Schermlezers lezen ze dus niet voor bij het veld. Zet belangrijke instructies daarom ook in het label (WCAG 1.3.1 en 3.3.2).
- Gebruik `autocomplete` bij persoonsgegevens (WCAG 1.3.5).

## API Referentie

### FormFieldTextInputComponent

Selector: `rhc-form-field-text-input`.

| Input                                                                         | Type                                                                                       | Default  | Beschrijving                                             |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | -------- | -------------------------------------------------------- |
| `inputId`                                                                     | `string`                                                                                   | -        | Verplicht. Id van het veld; ook gebruikt voor het label. |
| `label`                                                                       | `string`                                                                                   | -        | Tekst van het label.                                     |
| `description`                                                                 | `string`                                                                                   | -        | Beschrijving onder het label.                            |
| `showDescription`                                                             | `boolean`                                                                                  | `false`  | Toont de beschrijving.                                   |
| `errorMessage`                                                                | `string`                                                                                   | -        | Foutmelding; zichtbaar als `invalid` waar is.            |
| `invalid`                                                                     | `boolean`                                                                                  | `false`  | Foutstijl en `aria-invalid`.                             |
| `status`                                                                      | `string`                                                                                   | -        | Statustekst onder het veld.                              |
| `required`                                                                    | `boolean`                                                                                  | `false`  | Zet `aria-required`.                                     |
| `inputRequired`                                                               | `boolean`                                                                                  | `false`  | Zet het HTML-attribuut `required`.                       |
| `readonly`                                                                    | `boolean`                                                                                  | `false`  | Alleen-lezen.                                            |
| `type`                                                                        | `'text' \| 'email' \| 'tel' \| 'url' \| 'password' \| 'search' \| 'number' \| 'date' \| …` | `'text'` | Het soort invoer.                                        |
| `value`                                                                       | `string`                                                                                   | `''`     | Beginwaarde (zonder formulier).                          |
| `name, autocomplete, placeholder, size, minLength, maxLength, min, max, step` | ``                                                                                         | -        | Worden als attribuut op het `<input>` gezet.             |
| `dir`                                                                         | `'auto' \| 'ltr' \| 'rtl'`                                                                 | `'auto'` | Tekstrichting.                                           |

### FormFieldComponent

Selector: `rhc-form-field`. De wrapper die de onderdelen in vaste slots zet: `[rhc-form-label]`, `rhc-form-field-description`, `rhc-form-field-error-message` en `[rhc-text-input]`.

| Input             | Type                              | Default | Beschrijving                          |
| ----------------- | --------------------------------- | ------- | ------------------------------------- |
| `type`            | `'checkbox' \| 'radio' \| 'text'` | -       | Het soort veld, voor de styling.      |
| `invalid`         | `boolean`                         | `false` | Toont de foutmelding en de foutstijl. |
| `showLabel`       | `boolean`                         | `true`  | Toont het label-slot.                 |
| `showDescription` | `boolean`                         | `false` | Toont het beschrijving-slot.          |
| `showInput`       | `boolean`                         | `true`  | Toont het invoer-slot.                |
| `class`           | `string`                          | -       | Extra CSS-classes.                    |

### FormLabelComponent

Selector: `label[rhc-form-label]`.

| Input      | Type                    | Default | Beschrijving                                      |
| ---------- | ----------------------- | ------- | ------------------------------------------------- |
| `type`     | `'checkbox' \| 'radio'` | -       | Styling voor een label bij een checkbox of radio. |
| `checked`  | `boolean`               | `false` | Styling voor een gekozen optie.                   |
| `disabled` | `boolean`               | `false` | Styling voor een uitgeschakeld veld.              |

### FormFieldDescriptionComponent

Selector: `rhc-form-field-description`.

| Input     | Type      | Default | Beschrijving                   |
| --------- | --------- | ------- | ------------------------------ |
| `invalid` | `boolean` | `false` | Foutstijl.                     |
| `valid`   | `boolean` | `false` | Stijl voor een geldige waarde. |
| `warning` | `boolean` | `false` | Waarschuwingsstijl.            |
| `class`   | `string`  | -       | Extra CSS-classes.             |

### FormFieldErrorMessageComponent

Selector: `rhc-form-field-error-message`. Geen inputs; de inhoud is de foutmelding.
