<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Listbox (CSS)

De CSS van de Listbox-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/listbox-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/listbox-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<div class="utrecht-listbox utrecht-listbox--html-div" role="listbox" tabindex="0" aria-label="Listbox example">
  <ul class="utrecht-listbox__list" role="none">
    <li class="utrecht-listbox__option utrecht-listbox__option--html-li" aria-selected="false" role="option">
      Option #1
    </li>
    <li class="utrecht-listbox__option utrecht-listbox__option--html-li" aria-selected="false" role="option">
      Option #2
    </li>
    <li class="utrecht-listbox__option utrecht-listbox__option--html-li" aria-selected="false" role="option">
      Option #3
    </li>
  </ul>
</div>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-listbox--docs)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
