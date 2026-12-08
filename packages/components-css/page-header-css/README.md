<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Page Header (CSS)

Styling voor de `<header>` bovenaan de pagina.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/page-header-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/page-header-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<header class="rhc-page-header">
  <div class="rhc-page-section">
    <div class="rhc-page-section__content">
      <!-- logo en navigatie -->
    </div>
  </div>
</header>
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-page-header--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/page-header/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
