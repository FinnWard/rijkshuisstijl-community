<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Button component (Angular)

De `button[rhc-button]` is een attribuut-component op een gewone `<button>`. Hij voegt de classes van de huisstijl toe; alle gewone attributen en events van `<button>` blijven werken.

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
import { ButtonComponent } from '@rijkshuisstijl-community/components-angular';

@Component({
  selector: 'app-voorbeeld',
  imports: [ButtonComponent],
  template: ` <button rhc-button appearance="primary-action" type="button" (click)="opslaan()">Opslaan</button> `,
})
export class VoorbeeldComponent {}
```

### Primaire actie

Gebruik één primaire actie per scherm of formulier.

```html
<button rhc-button appearance="primary-action" type="submit">Versturen</button>
```

### Secundaire actie

```html
<button rhc-button appearance="secondary-action" type="button">Opslaan als concept</button>
```

### Subtiele actie

```html
<button rhc-button appearance="subtle" type="button">Annuleren</button>
```

### Button met icoon

Zet een `rhc-icon` vóór of na de tekst. Het icoon is decoratief, dus geef de `<svg>` `aria-hidden="true"`.

```html
<button rhc-button appearance="secondary-action" type="button">
  <rhc-icon><svg aria-hidden="true">…</svg></rhc-icon>
  Downloaden
</button>
```

### Groep met acties

Zet meerdere buttons in een [Action Group](?path=/docs/rhc-angular-action-group--docs).

```html
<rhc-action-group>
  <button rhc-button appearance="primary-action" type="submit">Versturen</button>
  <button rhc-button appearance="subtle" type="button">Annuleren</button>
</rhc-action-group>
```

## Toegankelijkheid in de implementatie

- Het is een echte `<button>`, dus `Enter` en `Spatie` werken en de button krijgt focus (WCAG 2.1.1).
- Zet altijd `type`: zonder `type` is een button in een formulier een verzendknop.
- `disabled` zet het attribuut `disabled`: de button is dan niet focusbaar en schermlezers slaan hem vaak over. Laat liever een foutmelding zien na het klikken (WCAG 3.3.1).
- Een button met alleen een icoon heeft een `aria-label` nodig (WCAG 1.1.1 en 4.1.2).

## API Referentie

### ButtonComponent

Selector: `button[rhc-button]`.

| Input        | Type                                                       | Default | Beschrijving                 |
| ------------ | ---------------------------------------------------------- | ------- | ---------------------------- |
| `appearance` | `'' \| 'primary-action' \| 'secondary-action' \| 'subtle'` | `''`    | Het uiterlijk van de button. |
| `disabled`   | `boolean`                                                  | `false` | Schakelt de button uit.      |
