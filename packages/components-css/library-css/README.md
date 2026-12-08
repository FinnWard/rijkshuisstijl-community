<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Componenten - CSS

**Het toepassen van design-elementen uit dit project is strikt verboden voor organisaties die geen deel uitmaken van de
centrale overheid van Nederland.**

Deze package is onderdeel van het [Rijkshuisstijl Community](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/README.md) project.

Elke component is ook los beschikbaar, bijvoorbeeld `@rijkshuisstijl-community/button-css`.

## Documentatie

- **[rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/)**: richtlijnen per component. Wanneer gebruik je de component, wanneer niet, welke patronen zijn er en welke WCAG-eisen horen erbij.
- **[Storybook](https://rijkshuisstijl-community.vercel.app/)**: documentatie voor ontwikkelaars, met onder "CSS Components" de HTML en classes van elke component.

## Aan de slag met CSS-componenten

Om de CSS-componenten van de Rijkshuisstijl Community te gebruiken, installeer je het [components-css npm package](https://www.npmjs.com/package/@rijkshuisstijl-community/components-css).

```bash
npm install @rijkshuisstijl-community/components-css
```

Dit installeert de CSS-componenten. Om deze componenten te gebruiken, moet je het thema toepassen in de volgende stap.

### Thema toepassen

Om de Rijkshuisstijl aan je project toe te voegen, installeer je het [design-tokens npm package](https://www.npmjs.com/package/@rijkshuisstijl-community/design-tokens).

```bash
npm install @rijkshuisstijl-community/design-tokens
```

Dit pakket bevat de CSS-variabelen van het design systeem. Importeer het `index.css`-bestand uit de `dist` map van het
pakket, en zet de class `rhc-theme` op het deel van je applicatie waar je het thema wilt toepassen.

```scss
@import '@rijkshuisstijl-community/design-tokens/dist/index.css'; // design tokens importeren
@import '@rijkshuisstijl-community/components-css/dist/index.css'; // css importeren
```

```html
<body class="rhc-theme">
  <p class="nl-paragraph rhc-paragraph">De componenten krijgen nu de styling van de huisstijl.</p>
</body>
```

#### Thema wijzigen

Importeer voor een ander thema `@rijkshuisstijl-community/design-tokens/dist/{thema}/index.css` en zet de class van dat thema (bijvoorbeeld `groen`) in plaats van `rhc-theme`. De thema's zijn `groen`, `hemelblauw`, `lintblauw`, `oranje`, `paars` en `robijnrood`, elk ook als `-information-dense`-variant.
Zie het volgende voorbeeld voor het thema "groen":

```scss
@import '@rijkshuisstijl-community/design-tokens/dist/groen/index.css'; // design tokens importeren
@import '@rijkshuisstijl-community/components-css/dist/index.css'; // css importeren
```

### Importeren in een cascade layer (aanbevolen)

Door de CSS van het design systeem in een eigen [cascade layer](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer) te importeren, wint de CSS van je eigen applicatie altijd van de CSS van het design systeem — ongeacht de specificiteit van de selectors. CSS buiten een layer gaat namelijk altijd vóór CSS binnen een layer.

```css
@import '@rijkshuisstijl-community/design-tokens/dist/index.css' layer(rhc-design-system);
@import '@rijkshuisstijl-community/components-css/dist/index.css' layer(rhc-design-system);

/* Eigen stijlen buiten de layer winnen altijd van de layer hierboven,
   ook met een lagere specificiteit: */
.nl-heading {
  color: red;
}
```

> [!NOTE]
> Gebruik je ook `@rijkshuisstijl-community/components-react`? Importeer de componenten dan via het `/no-side-effects` entrypoint (`import { Hero } from '@rijkshuisstijl-community/components-react/no-side-effects';`). Het standaard entrypoint laadt de component-CSS zelf als side effect, buiten je layer om — waardoor die alsnog van je eigen stijlen kan winnen.

Bekijk de [packages/font/README.md](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/font/README.md) voor de meerdere manieren om de lettertypen te installeren voor jouw project.
