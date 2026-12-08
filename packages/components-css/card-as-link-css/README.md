<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Card as Link (CSS)

De CSS van de Card as Link-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/card-as-link-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/card-as-link-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<div class="rhc-card-as-link rhc-card-as-link--default">
  <div class="rhc-card-as-link__content">
    <div class="rhc-card-as-link__heading">Card Heading</div>
    <div class="rhc-card-as-link__image-container" data-testid="rhc-card-as-link__image-container">
      <img
        alt="Placeholder Image"
        class="utrecht-img utrecht-img--photo rhc-card-as-link__image"
        src="/placeholder.jpg"
      />
    </div>
    <div class="rhc-card-as-link__icon"></div>
    <div class="rhc-card-as-link__description">Tekst van het voorbeeld.</div>
    <div class="rhc-card-as-link__metadata">Metadata</div>
  </div>
  <div class="rhc-card-as-link__footer">
    <div class="rhc-card-as-link__link rhc-card-as-link__anchor" data-testid="rhc-card-as-link__link">
      <a class="nl-link rhc-link" href="#" aria-label="Card Title" title="Card Title">Link label</a>
    </div>
  </div>
</div>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-card-as-link--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/card-as-link/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
