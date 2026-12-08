<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Link List Card (React)

De `LinkListCard` is een card met een kop en een Link List.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/link-list-card-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { LinkListCard } from '@rijkshuisstijl-community/link-list-card-react';
import { LinkListLink } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <LinkListCard heading="Veelgezocht" headingLevel={2}>
    <LinkListLink href="/huurtoeslag/">Huurtoeslag aanvragen</LinkListLink>
    <LinkListLink href="/zorgtoeslag/">Zorgtoeslag aanvragen</LinkListLink>
    <LinkListLink href="/wijzigen/">Wijziging doorgeven</LinkListLink>
  </LinkListCard>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rijkshuisstijl-link-list-card--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/link-list-card/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/link-list-card-react/no-side-effects`: die variant importeert geen CSS.
