<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Breadcrumb Navigation (React)

De `BreadcrumbNav` toont waar de huidige pagina zich in de structuur van de website bevindt, als een `<nav>` met een geordende lijst links.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/breadcrumb-nav-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { BreadcrumbNav, BreadcrumbNavLink } from '@rijkshuisstijl-community/breadcrumb-nav-react';

export const Voorbeeld = () => (
  <BreadcrumbNav label="Kruimelpad">
    <BreadcrumbNavLink href="/" index={0} rel="home">
      Home
    </BreadcrumbNavLink>
    <BreadcrumbNavLink href="/toeslagen/" index={1}>
      Toeslagen
    </BreadcrumbNavLink>
  </BreadcrumbNav>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-breadcrumb-nav--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/breadcrumb-navigation/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/breadcrumb-nav-react/no-side-effects`: die variant importeert geen CSS.
