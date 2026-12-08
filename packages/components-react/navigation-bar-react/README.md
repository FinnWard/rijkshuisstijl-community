<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Navigation Bar (React)

De `NavBar` is de hoofdnavigatie van een pagina.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/navigation-bar-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { NavBar, NavBarItem, NavBarLink, NavBarStart } from '@rijkshuisstijl-community/navigation-bar-react';

export const Voorbeeld = () => (
  <NavBar>
    <NavBarStart>
      <NavBarItem>
        <NavBarLink href="/">Home</NavBarLink>
      </NavBarItem>
      <NavBarItem>
        <NavBarLink href="/nieuws/">Nieuws</NavBarLink>
      </NavBarItem>
      <NavBarItem>
        <NavBarLink href="/contact/">Contact</NavBarLink>
      </NavBarItem>
    </NavBarStart>
  </NavBar>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-nav-bar--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/navigation-bar/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/navigation-bar-react/no-side-effects`: die variant importeert geen CSS.
