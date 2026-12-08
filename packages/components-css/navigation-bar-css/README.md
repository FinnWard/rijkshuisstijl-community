<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Navigation Bar (CSS)

De CSS van de Navigation Bar-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/navigation-bar-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/navigation-bar-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<nav class="rhc-nav-bar" aria-label="Hoofdnavigatie" style="--rhc-nav-bar-anchor: --hoofdnavigatie">
  <div class="rhc-nav-bar__menu" id="hoofdnavigatie-menu" popover="auto">
    <button class="rhc-nav-bar__toggle rhc-nav-bar__link" popovertarget="hoofdnavigatie-menu">
      <span class="utrecht-icon rhc-nav-bar__toggle-icon-open"><!-- menu-icoon --></span>
      <span class="utrecht-icon rhc-nav-bar__toggle-icon-close"><!-- kruis-icoon --></span>
      <span class="rhc-nav-bar__toggle-label">Menu</span>
    </button>
    <ul class="rhc-nav-bar__list rhc-nav-bar__list--start">
      <li class="rhc-nav-bar__item">
        <a class="rhc-nav-bar__link" href="/">Home</a>
      </li>
      <li class="rhc-nav-bar__item">
        <a class="rhc-nav-bar__link" aria-current="page" href="/nieuws">Nieuws</a>
      </li>
    </ul>
    <ul class="rhc-nav-bar__list rhc-nav-bar__list--end"></ul>
  </div>
</nav>
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-navbar--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/navigation-bar/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
