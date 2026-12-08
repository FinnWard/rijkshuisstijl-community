<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Componenten - React

**Het toepassen van design-elementen uit dit project is strikt verboden voor organisaties die geen deel uitmaken van de
centrale overheid van Nederland.**

Deze package is onderdeel van het [Rijkshuisstijl Community](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/README.md) project. Het bevat alle React-componenten. Elke component is ook los beschikbaar, bijvoorbeeld `@rijkshuisstijl-community/button-react`.

## Documentatie

- **[rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/)**: richtlijnen per component. Wanneer gebruik je de component, wanneer niet, welke patronen zijn er en welke WCAG-eisen horen erbij.
- **[Storybook](https://rijkshuisstijl-community.vercel.app/)**: documentatie voor ontwikkelaars. Installatie, codevoorbeelden per gebruikspatroon, toegankelijkheid in de code en de API.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

De CSS van de componenten zit in het package: als je een component importeert, wordt de CSS ervan mee geladen. Je hoeft zelf alleen de design tokens te importeren en de class `rhc-theme` op een voorouder-element te zetten. Anders zie je de componenten zonder styling.

```tsx
import '@rijkshuisstijl-community/design-tokens/dist/index.css';
import { Button } from '@rijkshuisstijl-community/components-react';

export const App = () => (
  <div className="rhc-theme">
    <Button purpose="primary" type="button">
      Klik hier
    </Button>
  </div>
);
```

> [!WARNING]
> Sommige componenten gebruiken client-side functionaliteit, zoals de [useRef](https://react.dev/reference/react/useRef)-hook. Die werkt alleen in client components. Zet in dat geval `"use client"` bovenaan het bestand. Lees meer over [server en client components](https://react.dev/reference/rsc/server-components).

### CSS zelf laden

Wil je de CSS zelf laden, bijvoorbeeld in een eigen [cascade layer](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer), importeer de componenten dan uit `@rijkshuisstijl-community/components-react/no-side-effects`. Die variant importeert geen CSS. Laad de CSS dan zelf met `@rijkshuisstijl-community/components-css`:

```css
@import '@rijkshuisstijl-community/design-tokens/dist/index.css' layer(rhc-design-system);
@import '@rijkshuisstijl-community/components-css/dist/index.css' layer(rhc-design-system);
```

```tsx
import { Button } from '@rijkshuisstijl-community/components-react/no-side-effects';
```

### Thema wijzigen

Importeer voor een ander thema `@rijkshuisstijl-community/design-tokens/dist/{thema}/index.css` en zet de class van dat thema op het voorouder-element. De thema's zijn `groen`, `hemelblauw`, `lintblauw`, `oranje`, `paars` en `robijnrood`, elk ook als `-information-dense`-variant. Bijvoorbeeld voor het thema "groen":

```tsx
import '@rijkshuisstijl-community/design-tokens/dist/groen/index.css';
import { Button } from '@rijkshuisstijl-community/components-react';

export const App = () => (
  <div className="groen">
    <Button purpose="primary" type="button">
      Klik hier
    </Button>
  </div>
);
```

Bekijk de [README van het font-package](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/font/README.md) voor de manieren om de lettertypen te installeren.

## Testing

Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer de componenten uit `@rijkshuisstijl-community/components-react/no-side-effects`.
