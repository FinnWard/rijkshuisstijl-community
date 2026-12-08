<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Link List component (Angular)

De `rhc-link-list` is een lijst met links, met een icoon voor elke link. De lijst bestaat uit `rhc-link-list`, `li[rhc-link-list-item]` en `a[rhc-link-list-link]`.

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
  IconComponent,
  LinkListComponent,
  LinkListItemComponent,
  LinkListLinkComponent,
} from '@rijkshuisstijl-community/components-angular';

@Component({
  selector: 'app-voorbeeld',
  imports: [IconComponent, LinkListComponent, LinkListItemComponent, LinkListLinkComponent],
  template: `
    <rhc-link-list>
      <li rhc-link-list-item>
        <a href="/paspoort/" rhc-link-list-link>
          <rhc-icon icon><svg aria-hidden="true">…</svg></rhc-icon>
          Paspoort aanvragen
        </a>
      </li>
    </rhc-link-list>
  `,
})
export class VoorbeeldComponent {}
```

### Lijst met links

Zet een kop boven de lijst, zodat duidelijk is waar de links over gaan.

### Links in kolommen

Zet meerdere lijsten in een [Column Layout](?path=/docs/rhc-angular-column-layout--docs).

```html
<rhc-column-layout>
  <div>
    <rhc-heading [level]="2">Reizen</rhc-heading>
    <rhc-link-list>…</rhc-link-list>
  </div>
  <div>
    <rhc-heading [level]="2">Verhuizen</rhc-heading>
    <rhc-link-list>…</rhc-link-list>
  </div>
</rhc-column-layout>
```

## Toegankelijkheid in de implementatie

- De links staan in een `<ul>`; schermlezers lezen het aantal voor (WCAG 1.3.1).
- Het icoon is decoratief; geef de `<svg>` `aria-hidden="true"` (WCAG 1.1.1).
- Maak elke linktekst duidelijk zonder de rest van de lijst (WCAG 2.4.4).

## API Referentie

### LinkListComponent

Selector: `rhc-link-list`. Rendert een `<ul>`; de inhoud zijn `li[rhc-link-list-item]`'s.

### LinkListItemComponent

Selector: `li[rhc-link-list-item]`. Geen inputs.

### LinkListLinkComponent

Selector: `a[rhc-link-list-link]`. Een icoon met het attribuut `icon` komt vóór de tekst.

| Input  | Type     | Default | Beschrijving                     |
| ------ | -------- | ------- | -------------------------------- |
| `href` | `string` | -       | Verplicht. Het doel van de link. |
