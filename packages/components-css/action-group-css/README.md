<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Action Group (CSS)

De CSS van de Action Group-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/action-group-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/action-group-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<p role="group" class="utrecht-action-group utrecht-action-group--column">
  <button type="button" class="nl-button rhc-button nl-button--primary">Save and continue</button
  ><button type="button" class="nl-button rhc-button nl-button--secondary">Back</button>
</p>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-action-group--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/action-group/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
