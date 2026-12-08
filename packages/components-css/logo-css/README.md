<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Logo (CSS)

De CSS van de Logo-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/logo-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/logo-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<figure
  class="rhc-logo"
  style="
    --rhc-logo-color: oklch(37.619% 0.09695 253.44);
    --rhc-logo-image-background-color: oklch(100% 0 0);
    --rhc-logo-image-color: oklch(37.619% 0.09695 253.44);
  "
>
  <div class="rhc-logo__image">
    <span class="utrecht-icon" role="presentation" aria-hidden="true"><svg>…</svg></span>
  </div>
  <figcaption class="rhc-logo__caption"><p class="rhc-logo__title">Title</p></figcaption>
</figure>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-logo--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/logo/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
