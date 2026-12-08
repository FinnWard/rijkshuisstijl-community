<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Card (CSS)

De CSS van de Card-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/card-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/card-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<div class="rhc-card rhc-card--default">
  <div class="rhc-card__content">
    <h2 class="rhc-card__heading">
      <a class="nl-link rhc-link rhc-card__link" href="#" title="Card Title">Card Heading</a>
    </h2>
    <p class="rhc-card__subheading">Card Subheading</p>
    <p class="rhc-card__description">Tekst van het voorbeeld.</p>
    <p class="rhc-card__metadata">Metadata</p>
  </div>
  <div class="rhc-card__footer">
    <div class="rhc-card__link" data-testid="rhc-card__link">
      <a class="nl-link rhc-link" href="#" title="Card Title">Link label</a>
    </div>
  </div>
</div>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-card--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/card/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
