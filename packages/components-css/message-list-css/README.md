<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Message List (CSS)

De CSS van de Message List-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/message-list-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/message-list-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<ul class="rhc-message-list rhc-message-list__item-container" role="list">
  <li role="listitem">
    <a class="rhc-message-list__item" href="#" role="link"
      ><span class="rhc-message-list__item-content"
        ><p class="nl-paragraph rhc-paragraph rhc-message-list__item__label">
          <span class="rhc-dot-badge" role="status"
            ><span class="rhc-dot-badge__sr-only" data-testid="rhc-dot-badge__sr-label">Nieuw</span><svg>…</svg></span
          >Pensioenfonds
        </p>
        <p class="nl-paragraph rhc-paragraph rhc-message-list__item__description">Uw pensioenoverzicht</p>
        <p class="nl-paragraph rhc-paragraph rhc-message-list__item__meta-data">01-05-2024</p>
        <span class="utrecht-icon rhc-message-list__item__end-icon" role="presentation" aria-hidden="true"
          ><svg class="tabler-icon tabler-icon-chevron-right">…</svg></span
        ></span
      ></a
    >
  </li>
  <li role="listitem">
    <a class="rhc-message-list__item" href="#" role="link"
      ><span class="rhc-message-list__item-content"
        ><p class="nl-paragraph rhc-paragraph rhc-message-list__item__label">RDW</p>
        <p class="nl-paragraph rhc-paragraph rhc-message-list__item__description">Herinnering APK</p>
        <p class="nl-paragraph rhc-paragraph rhc-message-list__item__meta-data">04-04-2024</p>
        <span class="utrecht-icon rhc-message-list__item__end-icon" role="presentation" aria-hidden="true"
          ><svg class="tabler-icon tabler-icon-chevron-right">…</svg></span
        ></span
      ></a
    >
  </li>
  <li role="listitem">
    <a class="rhc-message-list__item" href="#" role="link"
      ><span class="rhc-message-list__item-content"
        ><p class="nl-paragraph rhc-paragraph rhc-message-list__item__label">Samenwerkings-verband Haaglanden</p>
        <p class="nl-paragraph rhc-paragraph rhc-message-list__item__description">Aanslag OZB</p>
        <p class="nl-paragraph rhc-paragraph rhc-message-list__item__meta-data">04-04-2024</p>
        <span class="utrecht-icon rhc-message-list__item__end-icon" role="presentation" aria-hidden="true"
          ><svg class="tabler-icon tabler-icon-chevron-right">…</svg></span
        ></span
      ></a
    >
  </li>
</ul>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-message-list--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/message-list/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
