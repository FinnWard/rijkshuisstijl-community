<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD033 -->

# Rijkshuisstijl Community font

> <span lang="en">This is not the Rijkshuisstijl font, this is just a tribute.</span>
>
> — Tenacious B

Dit npm pakketje met fonts kun je gebruiken als alternatief op de officiële Rijkshuisstijl fonts, voor situaties waar je geen toestemming hebt om de officiële fonts te gebruiken.

- Alternatief voor **Rijkshuisstijl Web Sans**: wij gebruiken Fira Sans als een alternatief voor Rijkshuisstijl Web Sans.
- Alternatief voor **Rijkshuisstijl Web Serif**: er is nog geen goed alternatief gevonden voor Rijkshuisstijl Web Serif, daarom gebruiken we het sans-serif font Fira Sans ook als alternatief voor het serif font.

## Downloaden

Designers kunnen de font [Fira Sans downloaden via Fontsource](https://fontsource.org/fonts/fira-sans).

## Installatie

Installeer de font in Node.js projecten door het volgende commando in de terminal uit te voeren:

```shell
npm install -D @rijkshuisstijl-community/font
```

Gebruik in JavaScript frameworks zoals React en Angular de volgende code:

```mjs
import '@rijkshuisstijl-community/font/src/index.mjs';
```

Gebruik in SCSS de volgende code:

```scss
@import '@rijkshuisstijl-community/font/src/index.scss';
```

In plain HTML heb je twee opties. Als je een CDN gebruikt, dan kun je de CSS zo importeren:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@rijkshuisstijl-community/font/dist/index.css" />
```

Gebruik je geen CDN, dan kun je de CSS uit node_modules/ importeren:

```html
<link rel="stylesheet" href="node_modules/@rijkshuisstijl-community/font/dist/index.css" />
```

## Op zoek naar de officiële lettertypes?

De officiële lettertypes kun je downloaden via [rijkshuisstijl.nl](https://www.rijkshuisstijl.nl/publiek/modules/product/DigitalStyleGuide/default/index.aspx?ItemId=6745), als je voldoende rechten hebt. Bijvoorbeeld als je bij de Rijksoverheid werkt en je ingelogd bent via Citrix.

### Fonts downloaden via de network tab van developer tools

Dat is niet de bedoeling. De officiële manier om aan de fontbestanden te komen is via rijkshuisstijl.nl, via de eerdergenoemde link.

### Fonts opslaan op GitHub

Dat is niet de bedoeling. Als je de officiële fonts opslaat in een publieke GitHub repository, dan kun je e-mails verwachten met een vriendelijk doch dwingend verzoek om ze er weer te verwijderen.

### De officiële lettertypes gebruiken

Heb je wel toestemming om de officiële lettertypes van [rijkshuisstijl.nl](https://www.rijkshuisstijl.nl/publiek/modules/product/DigitalStyleGuide/default/index.aspx?ItemId=6745) te gebruiken? Dan kun je deze in je applicatie gebruiken! Hiervoor moet je een aantal stappen doorlopen. De implementatie van deze stappen kan verschillen op basis van je ontwikkelomgeving.

#### Stap 1

De font files beschikbaar maken binnen jouw applicatie. In Javascript frameworks doe je dit meestal door de bestanden toe te voegen aan de `public/` map.

#### Stap 2

Registreer de fonts in de CSS met `@font-face`, bijvoorbeeld in `index.css`. Gebruik per gewicht en stijl het bijbehorende bestand; de bestandsnamen hieronder zijn voorbeelden. Gebruik je een variabel font, dan is één `@font-face` per stijl genoeg, met een bereik in `font-weight`.

```css
@font-face {
  font-family: 'RijksSansVF';
  src: url('/fonts/RijksSansVF.woff2') format('woff2');
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'RijksSansVF';
  src: url('/fonts/RijksSansVF-Italic.woff2') format('woff2');
  font-weight: 100 900;
  font-style: italic;
  font-display: swap;
}

@font-face {
  font-family: 'RijksoverheidSerifWeb';
  src: url('/fonts/RijksoverheidSerifWeb-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'RijksoverheidSerifWeb';
  src: url('/fonts/RijksoverheidSerifWeb-Bold.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
```

#### Stap 3

De design tokens noemen de officiële fonts al als eerste keuze:

- `--rhc-text-font-family-sans`: `'RijksSansVF', 'Fira Sans', 'Arial', 'Verdana', sans-serif`
- `--rhc-text-font-family-serif`: `'RijksoverheidSerifWeb', 'Times New Roman', serif`

Gebruik je in `@font-face` precies deze namen, dan gebruiken de componenten de officiële fonts zonder verdere stappen. Gebruik je andere namen, overschrijf dan de tokens in een eigen [thema](https://nldesignsystem.nl/handboek/developer/thema-maken), of zet de CSS-variabelen zelf:

```css
.rhc-theme {
  --rhc-text-font-family-sans: 'MijnRijksSans', 'Fira Sans', sans-serif;
  --rhc-text-font-family-serif: 'MijnRijksSerif', serif;
}
```
