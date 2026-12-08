<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Rounded Corner (CSS)

De CSS van de Rounded Corner-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/rounded-corner-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/rounded-corner-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<div class="rhc-rounded-corner rhc-rounded-corner--position-start-start">
  <div style="padding: 3rem 1rem; background-color: var(--rhc-color-primary-500)">
    <span style="color: white">Rounded Corner Content</span>
  </div>
</div>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-rounded-corner--docs)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
