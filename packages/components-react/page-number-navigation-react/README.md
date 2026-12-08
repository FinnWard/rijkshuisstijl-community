<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Page Number Navigation (React)

De `PageNumberNavigation` toont links naar de pagina’s van een lange lijst, zoals zoekresultaten, met links naar de vorige en volgende pagina.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/page-number-navigation-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { PageNumberNavigation } from '@rijkshuisstijl-community/page-number-navigation-react';

export const Voorbeeld = () => (
  <PageNumberNavigation linkTemplate={(page) => `/zoeken?pagina=${page}`} page={3} totalPages={10} />
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/react-components-page-number-navigation--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/page-number-navigation/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/page-number-navigation-react/no-side-effects`: die variant importeert geen CSS.
