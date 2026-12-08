<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Paragraph component (Angular)

De `rhc-paragraph` rendert een `<p>` met de typografie van de huisstijl.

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
import { ParagraphComponent } from '@rijkshuisstijl-community/components-angular';

@Component({
  selector: 'app-voorbeeld',
  imports: [ParagraphComponent],
  template: ` <rhc-paragraph>Op deze pagina leest u hoe u een vergunning aanvraagt.</rhc-paragraph> `,
})
export class VoorbeeldComponent {}
```

### Alinea

Gebruik één `rhc-paragraph` per alinea, en geen lege paragrafen voor witruimte.

### Inleiding (lead)

Met `appearance="lead"` maak je een inleidende alinea, meestal direct onder de H1.

```html
<rhc-paragraph appearance="lead">Iedereen die in Nederland woont, kan een paspoort aanvragen.</rhc-paragraph>
```

## Toegankelijkheid in de implementatie

- De component rendert een `<p>`. Zet er geen koppen, lijsten of andere blokelementen in (WCAG 1.3.1).
- Een lead is alleen visueel groter; gebruik hem niet in plaats van een kop (WCAG 1.3.1).

## API Referentie

### ParagraphComponent

Selector: `rhc-paragraph`.

| Input        | Type                  | Default | Beschrijving                                     |
| ------------ | --------------------- | ------- | ------------------------------------------------ |
| `appearance` | `'lead' \| undefined` | -       | Maakt de alinea een inleiding met grotere tekst. |
