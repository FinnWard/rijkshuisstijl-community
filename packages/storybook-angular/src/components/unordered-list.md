<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Unordered List component (Angular)

De `ul[rhc-unordered-list]` is een attribuut-component op een `<ul>`: een opsomming waarvan de volgorde niet belangrijk is. De items zijn `li[rhc-unordered-list-item]`.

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
import { UnorderedListComponent, UnorderedListItemComponent } from '@rijkshuisstijl-community/components-angular';

@Component({
  selector: 'app-voorbeeld',
  imports: [UnorderedListComponent, UnorderedListItemComponent],
  template: `
    <ul rhc-unordered-list>
      <li rhc-unordered-list-item>Paspoort</li>
      <li rhc-unordered-list-item>Identiteitskaart</li>
    </ul>
  `,
})
export class VoorbeeldComponent {}
```

### Opsomming

### Geneste opsomming

Zet de geneste lijst in een item en geef die `[nested]="true"`.

```html
<ul rhc-unordered-list>
  <li rhc-unordered-list-item>
    Documenten
    <ul [nested]="true" rhc-unordered-list>
      <li rhc-unordered-list-item>Paspoort</li>
    </ul>
  </li>
</ul>
```

## Toegankelijkheid in de implementatie

- Een `<ul>` met `<li>`'s laat schermlezers weten dat het een lijst is en hoeveel items er zijn (WCAG 1.3.1).
- Zet een geneste lijst altijd in een `<li>` (WCAG 1.3.1).

## API Referentie

### UnorderedListComponent

Selector: `ul[rhc-unordered-list]`.

| Input    | Type      | Default | Beschrijving                                |
| -------- | --------- | ------- | ------------------------------------------- |
| `nested` | `boolean` | `false` | Styling voor een lijst in een andere lijst. |

### UnorderedListItemComponent

Selector: `li[rhc-unordered-list-item]`. Geen inputs.
