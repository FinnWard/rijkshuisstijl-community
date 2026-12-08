<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Navigation List (React)

De `NavigationList` is een lijst (`<ul>`) met grote, klikbare navigatie-items.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/navigation-list-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { NavigationList } from '@rijkshuisstijl-community/navigation-list-react';
import { NavigationListItem } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <NavigationList>
    <NavigationListItem
      description="Uw gegevens, familie en identiteitsbewijs"
      href="/identiteit/"
      icon="user"
      label="Identiteit"
    />
    <NavigationListItem
      description="Uw inkomen, toeslagen, bijdragen en belastingen"
      href="/financien/"
      icon="currency-euro"
      label="Financiën"
    />
  </NavigationList>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/react-components-navigation-list--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/navigation-list/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/navigation-list-react/no-side-effects`: die variant importeert geen CSS.
