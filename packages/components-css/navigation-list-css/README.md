<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Navigation List (CSS)

De CSS van de Navigation List-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/navigation-list-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/navigation-list-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<ul aria-label="Navigation List" class="rhc-navigation-list rhc-navigation-list--container-small" role="list">
  <li role="listitem">
    <a class="rhc-navigation-list__item" href="#" role="link"
      ><span class="utrecht-icon rhc-navigation-list__item__start-icon" role="presentation" aria-hidden="true"
        ><svg class="tabler-icon tabler-icon-user">…</svg></span
      ><span class="rhc-navigation-list__item-content"
        ><p class="nl-paragraph rhc-paragraph rhc-navigation-list__item__label">Identiteit</p>
        <p class="nl-paragraph rhc-paragraph rhc-navigation-list__item__description">
          Uw gegevens, familie en identiteitsbewijs
        </p>
        <span class="utrecht-icon rhc-navigation-list__item__end-icon" role="presentation" aria-hidden="true"
          ><svg class="tabler-icon tabler-icon-chevron-right">…</svg></span
        ></span
      ></a
    >
  </li>
  <li role="listitem">
    <a class="rhc-navigation-list__item" href="#" role="link"
      ><span class="utrecht-icon rhc-navigation-list__item__start-icon" role="presentation" aria-hidden="true"
        ><svg class="tabler-icon tabler-icon-currency-euro">…</svg></span
      ><span class="rhc-navigation-list__item-content"
        ><p class="nl-paragraph rhc-paragraph rhc-navigation-list__item__label">Financiën</p>
        <p class="nl-paragraph rhc-paragraph rhc-navigation-list__item__description">
          Uw inkomen, toeslagen, bijdragen en belastingen
        </p>
        <span class="utrecht-icon rhc-navigation-list__item__end-icon" role="presentation" aria-hidden="true"
          ><svg class="tabler-icon tabler-icon-chevron-right">…</svg></span
        ></span
      ></a
    >
  </li>
  <li role="listitem">
    <a class="rhc-navigation-list__item" href="#" role="link"
      ><span class="utrecht-icon rhc-navigation-list__item__start-icon" role="presentation" aria-hidden="true"
        ><svg class="tabler-icon tabler-icon-briefcase">…</svg></span
      ><span class="rhc-navigation-list__item-content"
        ><p class="nl-paragraph rhc-paragraph rhc-navigation-list__item__label">Werk</p>
        <p class="nl-paragraph rhc-paragraph rhc-navigation-list__item__description">
          Uw pensioen, arbeidsgegevens en uitkeringen
        </p>
        <span class="utrecht-icon rhc-navigation-list__item__end-icon" role="presentation" aria-hidden="true"
          ><svg class="tabler-icon tabler-icon-chevron-right">…</svg></span
        ></span
      ></a
    >
  </li>
</ul>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-navigation-list--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/navigation-list/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
