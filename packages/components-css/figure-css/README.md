<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Figure (CSS)

De CSS van de Figure-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/figure-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/figure-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<figure class="utrecht-figure rhc-figure">
  <div class="rhc-rounded-corner rhc-rounded-corner--size-md rhc-rounded-corner--position-start-end">
    <img alt="Multicolored tulip field" width="640" class="utrecht-img utrecht-img--photo" src="/placeholder.jpg" />
  </div>
  <figcaption class="utrecht-figure__caption">Bijschrift (figcaption) van afbeelding.</figcaption>
</figure>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-figure--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/figure/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
