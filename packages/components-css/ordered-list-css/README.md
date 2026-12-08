<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Ordered List (CSS)

De CSS van de Ordered List-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/ordered-list-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/ordered-list-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<ol class="utrecht-ordered-list">
  <li class="utrecht-ordered-list__item">Ordered List item 1</li>
  <li class="utrecht-ordered-list__item">Ordered List item 2</li>
  <li class="utrecht-ordered-list__item">Ordered List item 3</li>
</ol>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-ordered-list--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/ordered-list/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
