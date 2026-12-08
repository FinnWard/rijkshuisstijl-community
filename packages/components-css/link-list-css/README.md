<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Link List (CSS)

De CSS van de Link List-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/link-list-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/link-list-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<ul role="list" class="utrecht-link-list utrecht-link-list--html-ul rhc-link-list">
  <li class="utrecht-link-list__item rhc-link-list__item">
    <a href="#" class="utrecht-link utrecht-link--html-a utrecht-link-list__link"
      ><span class="utrecht-icon" role="presentation" aria-hidden="true"
        ><svg class="tabler-icon tabler-icon-chevron-right">…</svg></span
      ><span class="utrecht-link-list__link-text"
        >Learn about <i lang="fr">joi de vivre</i>, an essential foreign phrase!</span
      ></a
    >
  </li>
  <li class="utrecht-link-list__item rhc-link-list__item">
    <a href="#" class="utrecht-link utrecht-link--html-a utrecht-link-list__link"
      ><span class="utrecht-icon" role="presentation" aria-hidden="true"
        ><svg class="tabler-icon tabler-icon-chevron-right">…</svg></span
      ><span class="utrecht-link-list__link-text">Link 2</span></a
    >
  </li>
  <li class="utrecht-link-list__item rhc-link-list__item">
    <a href="#" class="utrecht-link utrecht-link--html-a utrecht-link-list__link"
      ><span class="utrecht-icon" role="presentation" aria-hidden="true"
        ><svg class="tabler-icon tabler-icon-chevron-right">…</svg></span
      ><span class="utrecht-link-list__link-text">Link 3</span></a
    >
  </li>
</ul>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-link-list--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/link-list/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
