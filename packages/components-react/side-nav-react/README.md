<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Side Navigation (React)

De `SideNav` is een `<nav>` voor navigatie aan de zijkant van de pagina, bijvoorbeeld binnen een onderdeel van de website.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/side-nav-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { SideNav } from '@rijkshuisstijl-community/side-nav-react';
import { SideNavItem, SideNavLink, SideNavList } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <SideNav heading="Mijn omgeving">
    <SideNavList>
      <SideNavItem>
        <SideNavLink href="/overzicht/">Overzicht</SideNavLink>
      </SideNavItem>
      <SideNavItem>
        <SideNavLink href="/berichten/">Berichten</SideNavLink>
      </SideNavItem>
    </SideNavList>
  </SideNav>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-sidenav--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/side-navigation/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/side-nav-react/no-side-effects`: die variant importeert geen CSS.
