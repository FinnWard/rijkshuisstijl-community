<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Componenten - Twig

**Het toepassen van design-elementen uit dit project is strikt verboden voor organisaties die geen deel uitmaken van de
centrale overheid van Nederland.**

Deze package is onderdeel van het [Rijkshuisstijl Community](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/README.md) project.

## Aan de slag met Twig-componenten

Om de Twig-componenten van de Rijkshuisstijl Community te gebruiken, installeer je het [components-twig npm package](https://www.npmjs.com/package/@rijkshuisstijl-community/components-twig).

```bash
npm install @rijkshuisstijl-community/components-twig
```

De templates staan in `node_modules/@rijkshuisstijl-community/components-twig/dist/`. Registreer die map in je Twig-omgeving onder de namespace `@rhc`, bijvoorbeeld met `$loader->addPath($pad, 'rhc')` of de Components-module van Drupal. Daarna kun je een template includen:

```twig
{% include '@rhc/Heading.twig' with {
  level: 2,
  children: 'Paspoort aanvragen',
  attributes: create_attribute(),
} %}
```

De templates gebruiken een Drupal-`Attribute`-object in de variabele `attributes`. Buiten Drupal maak je zelf een object met een `addClass()`-methode, of pas je de templates aan.

### Thema toepassen

De Twig-componenten hebben geen eigen styling. Om de Rijkshuisstijl aan je project toe te voegen, installeer je het [design-tokens npm package](https://www.npmjs.com/package/@rijkshuisstijl-community/design-tokens) en het [components-css npm package](https://www.npmjs.com/package/@rijkshuisstijl-community/components-css).

```bash
npm install @rijkshuisstijl-community/design-tokens @rijkshuisstijl-community/components-css
```

Dit pakket bevat de CSS-variabelen van het design systeem. Importeer het `index.css`-bestand uit de `dist` map van het
pakket, en zet de class `rhc-theme` op het deel van je applicatie waar je het thema wilt toepassen.

```scss
@import '@rijkshuisstijl-community/design-tokens/dist/index.css'; // design tokens importeren
@import '@rijkshuisstijl-community/components-css/dist/index.css'; // css importeren
```

#### Thema wijzigen

Importeer voor een ander thema `@rijkshuisstijl-community/design-tokens/dist/{thema}/index.css` en zet de class van dat thema (bijvoorbeeld `groen`) in plaats van `rhc-theme`.
Zie het volgende voorbeeld voor het thema "groen":

```scss
@import '@rijkshuisstijl-community/design-tokens/dist/groen/index.css'; // design tokens importeren
@import '@rijkshuisstijl-community/components-css/dist/index.css'; // css importeren
```

Bekijk de [packages/font/README.md](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/font/README.md) voor de meerdere manieren om de lettertypen te installeren voor jouw project.
