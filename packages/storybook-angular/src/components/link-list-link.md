<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Link List Link component (Angular)

De `a[rhc-link-list-link]` is een link in een [Link List](?path=/docs/rhc-angular-link-list--docs), met ruimte voor een icoon voor de tekst.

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
        <a href="/paspoort/" rhc-link-list-link>Paspoort aanvragen</a>
      </li>
    </rhc-link-list>
  `,
})
export class VoorbeeldComponent {}
```

### Link met icoon

Zet het attribuut `icon` op de `rhc-icon`; dan komt het icoon in het icoon-slot.

```html
<a href="/paspoort/" rhc-link-list-link>
  <rhc-icon icon><svg aria-hidden="true">…</svg></rhc-icon>
  Paspoort aanvragen
</a>
```

## Toegankelijkheid in de implementatie

- Gebruik de link alleen in een `li[rhc-link-list-item]` binnen een `rhc-link-list` (WCAG 1.3.1).
- Het icoon is decoratief; geef de `<svg>` `aria-hidden="true"` (WCAG 1.1.1).

## API Referentie

### LinkListLinkComponent

Selector: `a[rhc-link-list-link]`. Een icoon met het attribuut `icon` komt vóór de tekst.

| Input  | Type     | Default | Beschrijving                     |
| ------ | -------- | ------- | -------------------------------- |
| `href` | `string` | -       | Verplicht. Het doel van de link. |
