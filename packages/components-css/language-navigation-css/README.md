<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Language Navigation (CSS)

De CSS van de Language Navigation-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/language-navigation-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/language-navigation-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<div aria-label="Language selection" class="rhc-language-navigation">
  <button
    class="utrecht-link-button utrecht-link-button--html-button rhc-language-navigation__trigger"
    type="button"
    aria-controls="id-1"
    aria-expanded="false"
    data-state="closed"
  >
    Nederlands<span class="utrecht-icon" role="presentation" aria-hidden="true"
      ><svg class="tabler-icon tabler-icon-chevron-down">…</svg></span
    >
  </button>
</div>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-language-navigation--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/language-navigation/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
