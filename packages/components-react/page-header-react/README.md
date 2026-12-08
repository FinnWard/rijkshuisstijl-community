<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Page Header (React)

De `PageHeader` is de `<header>` bovenaan elke pagina.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/page-header-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { PageHeader } from '@rijkshuisstijl-community/page-header-react';
import { Logo } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <PageHeader>
    <div className="rhc-page-section">
      <div className="rhc-page-section__content">
        <Logo organisation="Organisatie" subtitle="Wat wij doen" />
      </div>
    </div>
  </PageHeader>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-page-header--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/page-header/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/page-header-react/no-side-effects`: die variant importeert geen CSS.
