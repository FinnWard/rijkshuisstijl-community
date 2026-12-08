<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Data Summary (CSS)

De CSS van de Data Summary-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/data-summary-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/data-summary-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<dl class="rhc-data-summary rhc-data-summary--column">
  <div class="rhc-data-summary__item">
    <dt class="rhc-data-summary__item-key">Soort</dt>
    <dd class="rhc-data-summary__item-value">Reuzenpanda</dd>
  </div>
  <div class="rhc-data-summary__item">
    <dt class="rhc-data-summary__item-key">Rijk</dt>
    <dd class="rhc-data-summary__item-value">Animalia (Dieren)</dd>
    <dd class="rhc-data-summary__item-action">
      <a class="nl-link rhc-link" href="#" target="_self"
        >Bekijk alle dieren<span class="utrecht-icon" role="presentation" aria-hidden="true"
          ><svg class="tabler-icon tabler-icon-external-link">…</svg></span
        ></a
      >
    </dd>
  </div>
  <div class="rhc-data-summary__item">
    <dt class="rhc-data-summary__item-key">Klasse</dt>
    <dd class="rhc-data-summary__item-value">Mammalia (Zoogdieren)</dd>
  </div>
</dl>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-data-summary--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/data-summary/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
