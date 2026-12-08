<!-- @license CC0-1.0 -->

# Voorbeeldapp: React + Vite

Een kleine voorbeeldapplicatie die laat zien hoe je de Rijkshuisstijl Community-componenten gebruikt in een React-project met [Vite](https://vite.dev/). Gebruik de app als blauwdruk: hij laat zien hoe je de componenten importeert en stijlt, en hoe je ze test.

De CI test de app ook. Breekt een wijziging in de componenten de opmaak of werking van deze app, dan faalt de pipeline en wordt de wijziging niet gepubliceerd.

## Techniek

- React met Vite
- pnpm als package manager
- Playwright voor end-to-end-tests

## Zo werkt de integratie

1. **Thema.** In `index.html` krijgt `<body>` de class `rhc-theme`. Daarmee gelden de design tokens van de Rijkshuisstijl.
2. **CSS.** `src/App.css` laadt de design tokens en de component-CSS in een cascade layer. Zo gaan je eigen stijlen altijd voor:

   ```css
   @import '@rijkshuisstijl-community/design-tokens/dist/index.css' layer(rhc-design-system);
   @import '@rijkshuisstijl-community/components-css/dist/index.css' layer(rhc-design-system);
   ```

3. **Componenten.** De app importeert de React-componenten via de `/no-side-effects`-ingang, omdat de CSS al in stap 2 geladen is:

   ```tsx
   import { Heading, Paragraph } from '@rijkshuisstijl-community/components-react/no-side-effects';
   ```

   Laad je de CSS niet zelf? Importeer dan uit `@rijkshuisstijl-community/components-react`. Die ingang neemt de CSS van elke component automatisch mee.

## Starten

Installeer en bouw de monorepo eerst vanuit de hoofdmap. De app gebruikt de packages uit de workspace.

```bash
pnpm install
```

```bash
pnpm run build
```

Start daarna de ontwikkelserver:

```bash
pnpm --filter @rijkshuisstijl-community/examples-react-vite dev
```

Open [http://localhost:5173](http://localhost:5173).

## Testen

De Playwright-tests staan in `tests/`. Playwright start de ontwikkelserver zelf.

```bash
pnpm --filter @rijkshuisstijl-community/examples-react-vite test:e2e
```

Voer je de tests voor het eerst uit? Installeer dan eerst de browser:

```bash
pnpm --filter @rijkshuisstijl-community/examples-react-vite exec playwright install chromium
```

Dit voorbeeld is onderdeel van het [Rijkshuisstijl Community](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/README.md) project.
