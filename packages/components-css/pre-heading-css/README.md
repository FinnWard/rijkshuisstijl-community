<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Pre-heading (CSS)

De CSS van de Pre-heading-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/pre-heading-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/pre-heading-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<div class="rhc-heading-container">
  <h2 class="nl-heading nl-heading--level-2 rhc-heading">Introductie</h2>
  <p class="utrecht-pre-heading rhc-pre-heading">Stap 1 van 8</p>
</div>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-pre-heading--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/pre-heading/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
