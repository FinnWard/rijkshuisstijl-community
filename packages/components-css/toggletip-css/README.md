<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Toggletip (CSS)

De CSS van de Toggletip-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/toggletip-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/toggletip-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<details class="rhc-toggletip">
  <summary aria-label="tooltip-content" class="rhc-toggletip__summary rhc-toggletip__button">
    <span class="utrecht-icon rhc-toggletip__icon" role="presentation" aria-hidden="true"
      ><svg class="tabler-icon tabler-icon-info-small">…</svg></span
    >
  </summary>
  <div class="rhc-toggletip__content">
    <div class="utrecht-alert utrecht-alert--info rhc-alert rhc-toggletip__alert">
      <div class="utrecht-alert__icon">
        <span class="utrecht-icon" role="presentation" aria-hidden="true"
          ><svg class="tabler-icon tabler-icon-info-circle">…</svg></span
        >
      </div>
      <div class="utrecht-alert__content">
        <div class="utrecht-alert__message" role="status">
          <p class="nl-paragraph rhc-paragraph">Tekst van het voorbeeld.</p>
        </div>
      </div>
    </div>
  </div>
</details>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-toggletip--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/toggletip/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
