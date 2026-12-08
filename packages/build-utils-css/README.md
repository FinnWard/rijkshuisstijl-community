<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community - Build utils CSS

Een intern buildscript voor de CSS-packages in `packages/components-css/*-css`. Het package is niet gepubliceerd (`"private": true`).

## Gebruik

Een CSS-package roept het script aan via de opdracht `build-css-package`:

```json
{
  "scripts": {
    "build": "build-css-package",
    "watch": "build-css-package && chokidar 'src/**/*' --follow-symlinks --command 'build-css-package'"
  },
  "devDependencies": {
    "@rijkshuisstijl-community/build-utils-css": "workspace:*"
  }
}
```

Het script draait in de map van het package en verwacht deze bestanden:

| Invoer                | Uitvoer                                                                 | Verplicht |
| --------------------- | ----------------------------------------------------------------------- | --------- |
| `src/index.scss`      | `dist/index.css`, `dist/index.min.css`, `dist/index.mjs` (+ `.d.mts`)   | Ja        |
| `src/html/index.scss` | `dist/html/index.css`, `dist/html/index.min.css`, `dist/html/index.mjs` | Nee       |
| `src/tokens.json`     | `dist/tokens.mjs` (+ `.d.mts`)                                          | Ja        |

Wat het script doet:

- Het compileert SCSS met [Sass](https://sass-lang.com/). Imports met `~` worden opgezocht in `node_modules`.
- Het voegt dubbele licentiecommentaren samen en verwijdert overig commentaar met [PostCSS](https://postcss.org/).
- Het minificeert de `.min.css`- en `.mjs`-varianten met [cssnano](https://cssnano.github.io/cssnano/).
- Het exporteert de geminificeerde CSS in `dist/index.mjs` als string (`export default "…"`), bijvoorbeeld voor gebruik in een shadow root.
- Met `NODE_ENV=development` schrijft het ook source maps.

`library-css` gebruikt dit script niet; dat package bundelt alle CSS-packages met een eigen buildstap.

Dit package is onderdeel van het [Rijkshuisstijl Community](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/README.md) project.
