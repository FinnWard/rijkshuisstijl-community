<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Footer (CSS)

De CSS van de Footer-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/footer-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/footer-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<footer class="rhc-page-footer rhc-page-footer--compact rhc-page-section">
  <div class="rhc-page-footer__secondary rhc-page-section__content">
    <div class="rhc-page-footer__navigation">
      <a class="rhc-link" href="/privacy">Privacy</a>
      <a class="rhc-link" href="/cookies">Cookies</a>
    </div>
  </div>
</footer>
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-footer--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/page-footer/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
