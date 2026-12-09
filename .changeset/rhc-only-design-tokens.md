---
'@rijkshuisstijl-community/design-tokens': major
---

Alle design tokens heten nu `rhc.*` of `basis.*`. De design tokens met de naam van een ander design system (`utrecht.*`, `nl.*`, `todo.*`, `ams.*` en `figma.*`) hebben een nieuwe naam in de `rhc` namespace gekregen, bijvoorbeeld `--utrecht-checkbox-border-color` is nu `--rhc-checkbox-border-color` en `--nl-button-primary-background-color` is nu `--rhc-button-primary-background-color`. De waarden zijn niet veranderd. Zie `MIGRATION.md` voor alle oude en nieuwe namen.

- CSS: de oude CSS-variabelen blijven werken. `index.css` en `root.css` laden `bridge.css`, die de oude CSS-variabelen de waarde van de nieuwe design tokens geeft, voor de CSS van andere design systems die de componenten gebruiken. Laad je de CSS van losse `-css` packages zonder `index.css` of `root.css` van de design tokens, laad dan ook `dist/bridge.css`.
- Een nieuwe CSS-variabele die je alleen op een deel van de pagina aanpast, komt nog niet aan bij componenten die CSS van een ander design system gebruiken. Pas die design tokens voorlopig aan op het element met de thema class.
- JavaScript en JSON: de oude namen staan niet meer in `index.js`, `tokens.js`, `index.json` en `tokens.json`, maar tot de volgende major versie wel in `deprecated.js`, `deprecated.d.ts` en `deprecated.json`.
- Figma / Tokens Studio: haal de nieuwe versie van `figma/figma.tokens.json` op voordat je design tokens aanpast. De build stopt als er design tokens buiten de `rhc` en `basis` namespace zijn; `pnpm run rename-namespaces` zet die om.
