<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Visually Hidden (CSS)

Verbergt tekst visueel, maar laat die beschikbaar voor schermlezers. Met `rhc-visually-hidden-mobile` alleen op kleine schermen.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/visually-hidden-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/visually-hidden-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<a href="/nieuws/1/">Lees meer<span class="rhc-visually-hidden"> over de nieuwe openingstijden</span></a>
```

## Documentatie

- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
