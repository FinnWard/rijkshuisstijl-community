<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Link List (React)

De `LinkList` is een lijst (`<ul>`) met losse links, elk een `LinkListLink`.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/link-list-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { LinkList, LinkListLink } from '@rijkshuisstijl-community/link-list-react';

export const Voorbeeld = () => (
  <LinkList>
    <LinkListLink href="/huurtoeslag/">Huurtoeslag</LinkListLink>
    <LinkListLink href="/zorgtoeslag/">Zorgtoeslag</LinkListLink>
  </LinkList>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-link-list--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/link-list/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/link-list-react/no-side-effects`: die variant importeert geen CSS.
