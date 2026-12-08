<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Hero (CSS)

De CSS van de Hero-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/hero-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/hero-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<section class="rhc-hero rhc-hero--text-align-start rhc-hero--aspect-ratio-16-9">
  <img alt="Tulip field" class="utrecht-img utrecht-img--photo rhc-hero__image" src="/placeholder.jpg" />
  <div class="rhc-hero__message">
    <hgroup class="utrecht-heading-group">
      <h3 class="nl-heading nl-heading--level-3 rhc-heading rhc-hero__heading">Heading</h3>
      <p class="nl-paragraph rhc-paragraph rhc-hero__sub-heading">Subtext</p>
    </hgroup>
  </div>
</section>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-hero--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/hero/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
