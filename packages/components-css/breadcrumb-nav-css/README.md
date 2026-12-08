<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Breadcrumb Navigation (CSS)

De CSS van de Breadcrumb Navigation-component van de Rijkshuisstijl Community, voor HTML zonder React.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/breadcrumb-nav-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/breadcrumb-nav-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

```html
<nav class="utrecht-breadcrumb-nav utrecht-breadcrumb-nav--html-ol rhc-breadcrumb-nav">
  <ol
    class="utrecht-breadcrumb-nav__list utrecht-breadcrumb-nav__list--html-ol"
    itemscope=""
    itemtype="https://schema.org/BreadcrumbList"
  >
    <li
      class="utrecht-breadcrumb-nav__item"
      itemscope=""
      itemtype="https://schema.org/ListItem"
      itemprop="itemListElement"
    >
      <a
        href="https://example.com/"
        class="utrecht-link utrecht-link--html-a utrecht-breadcrumb-nav__link utrecht-breadcrumb-nav__link--first"
        rel="home"
        itemprop="item"
        ><span class="utrecht-breadcrumb-nav__text" itemprop="name">Home</span><meta itemprop="position" content="1"
      /></a>
    </li>
    <li
      class="utrecht-breadcrumb-nav__item"
      itemscope=""
      itemtype="https://schema.org/ListItem"
      itemprop="itemListElement"
    >
      <a
        href="https://example.com/search"
        class="utrecht-link utrecht-link--html-a utrecht-breadcrumb-nav__link"
        rel="up"
        itemprop="item"
        ><span class="utrecht-breadcrumb-nav__text" itemprop="name">Zoeken</span><meta itemprop="position" content="2"
      /></a>
    </li>
    <li
      class="utrecht-breadcrumb-nav__item"
      itemscope=""
      itemtype="https://schema.org/ListItem"
      itemprop="itemListElement"
    >
      <a
        href="https://example.com/search?q=example"
        class="utrecht-link utrecht-link--html-a utrecht-breadcrumb-nav__link"
        rel="first"
        itemprop="item"
        ><span class="utrecht-breadcrumb-nav__text" itemprop="name">Example</span><meta itemprop="position" content="3"
      /></a>
    </li>
  </ol>
</nav>
```

Deze HTML komt uit het eerste voorbeeld in Storybook. Daar staan ook de andere varianten. Staan er andere componenten in de HTML, zoals een heading, link of icoon, importeer dan ook hun CSS, of gebruik `@rijkshuisstijl-community/components-css`.

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/css-breadcrumb-nav--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/breadcrumb-navigation/)
- [README van alle CSS-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)
