<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Accordion (CSS)

De CSS van de Accordion-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/accordion-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/accordion-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<div class="utrecht-accordion">
  <div class="utrecht-accordion__section">
    <h3 class="utrecht-accordion__header">
      <button
        aria-controls="vraag-1-panel"
        aria-expanded="false"
        class="utrecht-button utrecht-button--subtle utrecht-accordion__button"
        id="vraag-1-button"
        type="button"
      >
        <span class="utrecht-accordion__button-icon"><!-- chevron-icoon --></span>
        <span class="utrecht-accordion__button-label">Wat neem ik mee naar de afspraak?</span>
      </button>
    </h3>
    <div aria-labelledby="vraag-1-button" class="utrecht-accordion__panel" hidden id="vraag-1-panel" role="region">
      Neem uw oude paspoort en een pasfoto mee.
    </div>
  </div>
</div>
```

Het openen en sluiten regel je zelf met JavaScript: wissel `aria-expanded` op de button en `hidden` op het paneel. De React-component doet dit al.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-accordion--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/accordion/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
