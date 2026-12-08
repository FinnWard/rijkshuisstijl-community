<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Code Input Group (CSS)

De CSS van de Code Input Group-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/code-input-group-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/code-input-group-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<div class="utrecht-form-fieldset">
  <fieldset class="utrecht-form-fieldset__fieldset utrecht-form-fieldset--html-fieldset">
    <div class="utrecht-form-field">
      <div class="rhc-code-input-group">
        <input
          aria-label="1/6"
          autocomplete="one-time-code"
          data-key="0"
          data-testid="rhc-code-input-0"
          id="id-1"
          maxlength="6"
          pattern="^[a-zA-Z0-9]{1,6}$"
          class="utrecht-textbox utrecht-textbox--html-input rhc-text-input rhc-code-input"
          dir="auto"
          type="text"
        /><input
          aria-label="2/6"
          autocomplete="off"
          data-key="1"
          data-testid="rhc-code-input-1"
          id="id-1"
          maxlength="1"
          pattern="[a-zA-Z0-9]"
          class="utrecht-textbox utrecht-textbox--html-input rhc-text-input rhc-code-input"
          dir="auto"
          type="text"
        /><input
          aria-label="3/6"
          autocomplete="off"
          data-key="2"
          data-testid="rhc-code-input-2"
          id="id-1"
          maxlength="1"
          pattern="[a-zA-Z0-9]"
          class="utrecht-textbox utrecht-textbox--html-input rhc-text-input rhc-code-input"
          dir="auto"
          type="text"
        /><input
          aria-label="4/6"
          autocomplete="off"
          data-key="3"
          data-testid="rhc-code-input-3"
          id="id-1"
          maxlength="1"
          pattern="[a-zA-Z0-9]"
          class="utrecht-textbox utrecht-textbox--html-input rhc-text-input rhc-code-input"
          dir="auto"
          type="text"
        /><input
          aria-label="5/6"
          autocomplete="off"
          data-key="4"
          data-testid="rhc-code-input-4"
          id="id-1"
          maxlength="1"
          pattern="[a-zA-Z0-9]"
          class="utrecht-textbox utrecht-textbox--html-input rhc-text-input rhc-code-input"
          dir="auto"
          type="text"
        /><input
          aria-label="6/6"
          autocomplete="off"
          data-key="5"
          data-testid="rhc-code-input-5"
          id="id-1"
          maxlength="1"
          pattern="[a-zA-Z0-9]"
          class="utrecht-textbox utrecht-textbox--html-input rhc-text-input rhc-code-input"
          dir="auto"
          type="text"
        />
      </div>
    </div>
  </fieldset>
</div>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-code-input-group--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/code-input-group/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
