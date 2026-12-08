<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Unordered List (React)

De `UnorderedList` rendert een `<ul>`: een opsomming waarvan de volgorde niet belangrijk is.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/unordered-list-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { UnorderedList } from '@rijkshuisstijl-community/unordered-list-react';
import { UnorderedListItem } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <UnorderedList>
    <UnorderedListItem>Paspoort</UnorderedListItem>
    <UnorderedListItem>Identiteitskaart</UnorderedListItem>
    <UnorderedListItem>Rijbewijs</UnorderedListItem>
  </UnorderedList>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-unordered-list--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/unordered-list/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/unordered-list-react/no-side-effects`: die variant importeert geen CSS.
