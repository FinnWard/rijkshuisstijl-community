<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Page Number Navigation (CSS)

De CSS van de Page Number Navigation-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/page-number-navigation-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/page-number-navigation-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<nav aria-labelledby="ams-pagination-a11y-label" class="ams-pagination">
  <span class="ams-visually-hidden" id="ams-pagination-a11y-label">Paginering</span>
  <ol class="ams-pagination__list">
    <li>
      <a aria-current="page" class="ams-pagination__link" href="/1"
        ><span class="ams-visually-hidden">Pagina 1</span><span aria-hidden="true">1</span></a
      >
    </li>
    <li>
      <a class="ams-pagination__link" href="/2"
        ><span class="ams-visually-hidden">Ga naar pagina 2</span><span aria-hidden="true">2</span></a
      >
    </li>
    <li>
      <a class="ams-pagination__link" href="/3"
        ><span class="ams-visually-hidden">Ga naar pagina 3</span><span aria-hidden="true">3</span></a
      >
    </li>
    <li aria-hidden="true">…</li>
    <li>
      <a class="ams-pagination__link" href="/10"
        ><span class="ams-visually-hidden">Ga naar pagina 10</span><span aria-hidden="true">10</span></a
      >
    </li>
  </ol>
  <a class="ams-pagination__link" href="/2" rel="next"
    ><span class="ams-visually-hidden">Volgende pagina</span><span aria-hidden="true">volgende</span
    ><span class="ams-icon"><svg aria-hidden="true">…</svg></span></a
  >
</nav>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-page-number-navigation--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/page-number-navigation/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
