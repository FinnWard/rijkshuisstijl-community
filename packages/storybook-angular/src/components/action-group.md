<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Action Group component (Angular)

De `rhc-action-group` zet een of meer buttons of links naast of onder elkaar, met de juiste ruimte ertussen. De component rendert een `<div>` met de classes van de Utrecht Action Group.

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
import { ActionGroupComponent, ButtonComponent } from '@rijkshuisstijl-community/components-angular';

@Component({
  selector: 'app-voorbeeld',
  imports: [ActionGroupComponent, ButtonComponent],
  template: `
    <rhc-action-group>
      <button rhc-button appearance="primary-action" type="submit">Versturen</button>
      <button rhc-button appearance="secondary-action" type="button">Opslaan als concept</button>
    </rhc-action-group>
  `,
})
export class VoorbeeldComponent {}
```

### Acties naast elkaar

`direction="row"` is de standaard. Zet de belangrijkste actie eerst.

```html
<rhc-action-group direction="row">
  <button rhc-button appearance="primary-action" type="submit">Versturen</button>
  <button rhc-button appearance="secondary-action" type="button">Vorige stap</button>
</rhc-action-group>
```

### Acties onder elkaar

```html
<rhc-action-group direction="column">…</rhc-action-group>
```

### Acties onder elkaar over de volle breedte

Met `column-stretch` worden de acties zo breed als de groep, bijvoorbeeld op smalle schermen.

```html
<rhc-action-group direction="column-stretch">…</rhc-action-group>
```

## Toegankelijkheid in de implementatie

- De groep heeft geen rol; het is alleen layout. De volgorde in de HTML is de volgorde voor toetsenbord en schermlezer: zet de acties in de logische volgorde (WCAG 1.3.2 en 2.4.3).
- Geef elke button een duidelijke tekst die zegt wat er gebeurt (WCAG 2.4.6).

## API Referentie

### ActionGroupComponent

Selector: `rhc-action-group`. De inhoud komt in een `<div class="utrecht-action-group">`.

| Input       | Type                                    | Default | Beschrijving               |
| ----------- | --------------------------------------- | ------- | -------------------------- |
| `direction` | `'row' \| 'column' \| 'column-stretch'` | `'row'` | De richting van de acties. |
