<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Column Layout component (Angular)

De `rhc-column-layout` verdeelt de inhoud over kolommen die meebewegen met de schermbreedte. De component rendert een `<div>` met de classes van de Utrecht Column Layout.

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
import {
  ColumnLayoutComponent,
  HeadingComponent,
  ParagraphComponent,
} from '@rijkshuisstijl-community/components-angular';

@Component({
  selector: 'app-voorbeeld',
  imports: [ColumnLayoutComponent, HeadingComponent, ParagraphComponent],
  template: `
    <rhc-column-layout>
      <div>
        <rhc-heading [level]="2">Paspoort</rhc-heading>
        <rhc-paragraph>Vraag een paspoort aan bij uw gemeente.</rhc-paragraph>
      </div>
      <div>
        <rhc-heading [level]="2">Rijbewijs</rhc-heading>
        <rhc-paragraph>Verleng uw rijbewijs op tijd.</rhc-paragraph>
      </div>
    </rhc-column-layout>
  `,
})
export class VoorbeeldComponent {}
```

### Blokken in kolommen

Met `[rule]="true"` staat er een lijn tussen de kolommen.

```html
<rhc-column-layout [rule]="true">…</rhc-column-layout>
```

## Toegankelijkheid in de implementatie

- De kolommen volgen de volgorde in de HTML. Zorg dat de inhoud ook van boven naar beneden gelezen logisch is (WCAG 1.3.2).
- Bij 400% zoom staan de kolommen onder elkaar; controleer dat er dan niets horizontaal scrolt (WCAG 1.4.10).

## API Referentie

### ColumnLayoutComponent

Selector: `rhc-column-layout`.

| Input  | Type      | Default | Beschrijving                       |
| ------ | --------- | ------- | ---------------------------------- |
| `rule` | `boolean` | `false` | Toont een lijn tussen de kolommen. |
