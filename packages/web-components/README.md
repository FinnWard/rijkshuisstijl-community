<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Componenten - Web Components

**Het toepassen van design-elementen uit dit project is strikt verboden voor organisaties die geen deel uitmaken van de
centrale overheid van Nederland.**

Deze package is onderdeel van het [Rijkshuisstijl Community](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/README.md) project.

## Aan de slag met Web Components

Om de componenten van de Rijkshuisstijl Community te gebruiken, installeer je het [web-components npm package](https://www.npmjs.com/package/@rijkshuisstijl-community/web-components).

De componenten hebben geen eigen styling. Om de Rijkshuisstijl aan je project toe te voegen, installeer je het [design-tokens npm package](https://www.npmjs.com/package/@rijkshuisstijl-community/design-tokens) en [component-css npm package](https://www.npmjs.com/package/@rijkshuisstijl-community/components-css).

> [!NOTE]  
> Let erop dat je `@rijkshuisstijl-community/design-tokens/dist/index.css` importeert **en** dat de component in een element staat met de class `rhc-theme`. Anders zie je de component zonder styling.

```bash
npm install @rijkshuisstijl-community/web-components @rijkshuisstijl-community/components-css @rijkshuisstijl-community/design-tokens
```

Dit installeert de componenten, de design tokens en de styling. Importeer de componenten in je app (met een bundler, zoals Vite) en registreer ze met `customElements.define`. Daarna kun je ze in je HTML gebruiken:

```html
<!DOCTYPE html>
<html lang="nl">
  <head>
    <title>RHC web-components</title>
    <!-- componenten importeren -->
    <script type="module">
      import { ButtonWebComponent } from '@rijkshuisstijl-community/web-components';

      // NB: let op dat je hier elk te gebruiken component definieert
      customElements.define('rhc-button', ButtonWebComponent);
    </script>
    <!-- design tokens importeren -->
    <link rel="stylesheet" href="node_modules/@rijkshuisstijl-community/design-tokens/dist/index.css" />
    <!-- css importeren -->
    <link rel="stylesheet" href="node_modules/@rijkshuisstijl-community/components-css/dist/index.css" />
  </head>
  <body>
    <!--geef alle thema tokens mee aan child components voor styling-->
    <div class="rhc-theme">
      <rhc-button>Click Here!</rhc-button>
    </div>
  </body>
</html>
```

### Thema toepassen

Voor de thema's gebruiken we twee packages: [design-tokens npm package](https://www.npmjs.com/package/@rijkshuisstijl-community/design-tokens) en [component-css npm package](https://www.npmjs.com/package/@rijkshuisstijl-community/components-css).

Dit pakket bevat de CSS-variabelen van het design systeem. Importeer het `index.css`-bestand uit de `dist` map van het
pakket, en zet de class `rhc-theme` op het deel van je applicatie waar je het thema wilt toepassen.

#### Thema wijzigen

Importeer voor een ander thema `@rijkshuisstijl-community/design-tokens/dist/{thema}/index.css` en zet de class van dat thema (bijvoorbeeld `groen`) in plaats van `rhc-theme`.
Zie het volgende voorbeeld voor het thema "groen":

```html
<!DOCTYPE html>
<html lang="nl">
  <head>
    <title>RHC web-components</title>
    <!-- componenten importeren -->
    <script type="module">
      import { ButtonWebComponent } from '@rijkshuisstijl-community/web-components';
      customElements.define('rhc-button', ButtonWebComponent);
    </script>
    <!-- design tokens importeren -->
    <link rel="stylesheet" href="node_modules/@rijkshuisstijl-community/design-tokens/dist/groen/index.css" />
    <!-- css importeren -->
    <link rel="stylesheet" href="node_modules/@rijkshuisstijl-community/components-css/dist/index.css" />
  </head>
  <body>
    <!--geef alle thema tokens mee aan child components voor styling-->
    <div class="groen">
      <rhc-button>Click Here!</rhc-button>
    </div>
  </body>
</html>
```

Bekijk de [packages/font/README.md](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/font/README.md) voor de meerdere manieren om de lettertypen te installeren voor jouw project.
