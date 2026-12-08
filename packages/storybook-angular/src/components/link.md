<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Link component (Angular)

De `rhc-link` rendert een `<a>` met de styling van de huisstijl.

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
import { LinkComponent } from '@rijkshuisstijl-community/components-angular';

@Component({
  selector: 'app-voorbeeld',
  imports: [LinkComponent],
  template: ` <rhc-link href="/contact/">Neem contact met ons op</rhc-link> `,
})
export class VoorbeeldComponent {}
```

### Link in lopende tekst

Gebruik `[inline]="true"` in een alinea, zodat de link onderstreept is en met de tekst meeloopt.

```html
<rhc-paragraph>
  Lees meer over
  <rhc-link [inline]="true" href="/paspoort/">een paspoort aanvragen</rhc-link>.
</rhc-paragraph>
```

### Losse link

```html
<rhc-link href="/contact/">Neem contact met ons op</rhc-link>
```

### Link met icoon

Alleen bij een losse link, niet in lopende tekst.

```html
<rhc-link href="https://www.belastingdienst.nl/">
  Belastingdienst
  <rhc-icon><svg aria-hidden="true">…</svg></rhc-icon>
</rhc-link>
```

### Link naar een bestand

Noem het formaat en de grootte in de linktekst.

```html
<rhc-link href="/jaarverslag-2025.pdf">Jaarverslag 2025 (pdf, 2,4 MB)</rhc-link>
```

## Toegankelijkheid in de implementatie

- De linktekst zegt waar de link naartoe gaat, ook buiten de context (WCAG 2.4.4).
- Een link in lopende tekst is niet alleen aan de kleur te herkennen; gebruik `inline` (WCAG 1.4.1).
- Gebruik `target="_blank"` alleen als het nodig is, en zeg het dan in de linktekst (WCAG 3.2.5).
- Let op: attributen zoals `rel`, `download`, `hreflang` en `aria-current` komen nu op het `rhc-link`-element terecht en niet op de `<a>`. Ze werken dus niet.

## API Referentie

### LinkComponent

Selector: `rhc-link`.

| Input    | Type                                                           | Default   | Beschrijving                            |
| -------- | -------------------------------------------------------------- | --------- | --------------------------------------- |
| `href`   | `string`                                                       | -         | Verplicht. Het doel van de link.        |
| `inline` | `boolean`                                                      | -         | Styling voor een link in lopende tekst. |
| `target` | `'_self' \| '_blank' \| '_parent' \| '_top' \| '_unfencedTop'` | `'_self'` | Waar de link opent.                     |
