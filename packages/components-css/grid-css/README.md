<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Grid (CSS)

Een responsive grid met 12 kolommen. Met `rhc-grid__cell-t-*` (tablet) en `rhc-grid__cell-d-*` (desktop) kies je hoeveel kolommen een cel beslaat.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/grid-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/grid-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<div class="rhc-grid">
  <div class="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">…</div>
  <div class="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">…</div>
</div>
```

## Documentatie

- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
