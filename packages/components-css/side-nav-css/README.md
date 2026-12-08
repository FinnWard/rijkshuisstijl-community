<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Side Navigation (CSS)

De CSS van de Side Navigation-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/side-nav-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/side-nav-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<nav class="rhc-side-nav">
  <ul class="rhc-side-nav__list" role="list">
    <li class="rhc-side-nav__item" role="listitem">
      <a aria-current="page" class="rhc-side-nav__link" role="link" href="/#"
        ><span class="utrecht-icon" role="presentation" aria-hidden="true"
          ><svg class="tabler-icon tabler-icon-grid-dots">…</svg></span
        >Overzicht</a
      >
    </li>
  </ul>
  <hr class="utrecht-separator rhc-separator" />
  <ul class="rhc-side-nav__list" role="list">
    <li class="rhc-side-nav__item" role="listitem">
      <a class="rhc-side-nav__link" role="link" href="/#"
        ><span class="utrecht-icon" role="presentation" aria-hidden="true"
          ><svg class="tabler-icon tabler-icon-calendar-check">…</svg></span
        >Mijn taken</a
      >
    </li>
    <li class="rhc-side-nav__item" role="listitem">
      <a class="rhc-side-nav__link" role="link" href="/#"
        ><span class="utrecht-icon" role="presentation" aria-hidden="true"
          ><svg class="tabler-icon tabler-icon-mail">…</svg></span
        >Mijn berichten<span class="nl-number-badge rhc-number-badge">2</span></a
      >
    </li>
    <li class="rhc-side-nav__item" role="listitem">
      <a class="rhc-side-nav__link" role="link" href="/#"
        ><span class="utrecht-icon" role="presentation" aria-hidden="true"
          ><svg class="tabler-icon tabler-icon-edit">…</svg></span
        >Mijn lopende zaken</a
      >
    </li>
  </ul>
  <hr class="utrecht-separator rhc-separator" />
  <ul class="rhc-side-nav__list" role="list">
    <li class="rhc-side-nav__item" role="listitem">
      <a class="rhc-side-nav__link" role="link" href="/#"
        ><span class="utrecht-icon" role="presentation" aria-hidden="true"
          ><svg class="tabler-icon tabler-icon-user">…</svg></span
        >Mijn gegevens</a
      >
    </li>
  </ul>
</nav>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-side-nav--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/side-navigation/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
