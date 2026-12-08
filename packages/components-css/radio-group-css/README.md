<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Radio Group (CSS)

De CSS van de Radio Group-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/radio-group-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/radio-group-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<div class="rhc-radio-group">
  <div
    class="utrecht-form-field utrecht-form-field--text rhc-form-field utrecht-form-field utrecht-form-field--radio rhc-radio"
  >
    <div class="utrecht-form-field__label"><label for="id-1" class="utrecht-form-label">Radio option</label></div>
    <div class="utrecht-form-field__input rhc-form-field-radio-option__input">
      <input
        class="utrecht-radio-button utrecht-radio-button--html-input rhc-radio"
        id="id-1"
        type="radio"
        name="radio-group"
      />
    </div>
  </div>
  <div
    class="utrecht-form-field utrecht-form-field--text rhc-form-field utrecht-form-field utrecht-form-field--radio rhc-radio"
  >
    <div class="utrecht-form-field__label"><label for="id-2" class="utrecht-form-label">Radio option</label></div>
    <div class="utrecht-form-field__input rhc-form-field-radio-option__input">
      <input
        class="utrecht-radio-button utrecht-radio-button--html-input rhc-radio"
        id="id-2"
        type="radio"
        name="radio-group"
      />
    </div>
  </div>
  <div
    class="utrecht-form-field utrecht-form-field--text rhc-form-field utrecht-form-field utrecht-form-field--radio rhc-radio"
  >
    <div class="utrecht-form-field__label"><label for="id-3" class="utrecht-form-label">Radio option</label></div>
    <div class="utrecht-form-field__input rhc-form-field-radio-option__input">
      <input
        class="utrecht-radio-button utrecht-radio-button--html-input rhc-radio"
        id="id-3"
        type="radio"
        name="radio-group"
      />
    </div>
  </div>
  <div
    class="utrecht-form-field utrecht-form-field--text rhc-form-field utrecht-form-field utrecht-form-field--radio rhc-radio"
  >
    <div class="utrecht-form-field__label"><label for="id-4" class="utrecht-form-label">Radio option</label></div>
    <div class="utrecht-form-field__input rhc-form-field-radio-option__input">
      <input
        class="utrecht-radio-button utrecht-radio-button--html-input rhc-radio"
        id="id-4"
        type="radio"
        name="radio-group"
      />
    </div>
  </div>
</div>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-radio-group--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/radio-group/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
