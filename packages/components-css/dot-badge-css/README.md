<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Dot Badge (CSS)

De CSS van de Dot Badge-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/dot-badge-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/dot-badge-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<span class="rhc-dot-badge" role="status"
  ><span class="rhc-dot-badge__sr-only" data-testid="rhc-dot-badge__sr-label">Nieuw bericht</span><svg>…</svg></span
>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-dot-badge--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/dot-badge/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
