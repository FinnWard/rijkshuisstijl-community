<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community File Input (CSS)

De CSS van de File Input-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/file-input-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/file-input-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<div class="rhc-file-input">
  <input multiple="" accept=".doc,.docx,.xlsx,.pdf,.zip,.jpg,.png,.bmp,.gif" type="file" style="display: none" />
  <div class="rhc-file-input__button-feedback-container">
    <button type="button" class="nl-button rhc-button nl-button--secondary">Bestanden kiezen</button>
    <p class="nl-paragraph rhc-paragraph rhc-file-input__feedback">Geen bestand gekozen</p>
  </div>
  <div class="rhc-file-input__files-container"></div>
</div>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-file-input--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/file-input/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
