<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Code Input (CSS)

Styling voor één tekstveld van de Code Input Group.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/code-input-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/code-input-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<input class="utrecht-textbox utrecht-textbox--html-input rhc-text-input rhc-code-input" maxlength="1" type="text" />
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-code-input-group--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/code-input-group/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
