<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Checkbox Group (CSS)

De CSS van de Checkbox Group-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/checkbox-group-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/checkbox-group-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<div class="rhc-checkbox-group" role="group">
  <div
    id="id-1"
    class="utrecht-form-field utrecht-form-field--checkbox utrecht-form-field__checkbox rhc-form-label--checkbox rhc-form-field-checkbox-option rhc-form-field"
  >
    <div class="utrecht-form-field__label utrecht-form-field__label--checkbox">
      <label for="id-2" class="utrecht-form-label utrecht-form-label--checkbox"
        ><input
          id="id-2"
          class="utrecht-checkbox utrecht-checkbox--html-input utrecht-checkbox--custom utrecht-form-field__input"
          type="checkbox"
        />Checkbox 1</label
      >
    </div>
  </div>
  <div
    id="id-3"
    class="utrecht-form-field utrecht-form-field--checkbox utrecht-form-field__checkbox rhc-form-label--checkbox rhc-form-field-checkbox-option rhc-form-field"
  >
    <div class="utrecht-form-field__label utrecht-form-field__label--checkbox">
      <label for="id-4" class="utrecht-form-label utrecht-form-label--checkbox"
        ><input
          id="id-4"
          class="utrecht-checkbox utrecht-checkbox--html-input utrecht-checkbox--custom utrecht-form-field__input"
          type="checkbox"
        />Checkbox 2</label
      >
    </div>
  </div>
  <div
    id="id-5"
    class="utrecht-form-field utrecht-form-field--checkbox utrecht-form-field__checkbox rhc-form-label--checkbox rhc-form-field-checkbox-option rhc-form-field"
  >
    <div class="utrecht-form-field__label utrecht-form-field__label--checkbox">
      <label for="id-6" class="utrecht-form-label utrecht-form-label--checkbox"
        ><input
          id="id-6"
          class="utrecht-checkbox utrecht-checkbox--html-input utrecht-checkbox--custom utrecht-form-field__input"
          type="checkbox"
        />Checkbox 3</label
      >
    </div>
  </div>
</div>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-checkbox-group--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/checkbox-group/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
