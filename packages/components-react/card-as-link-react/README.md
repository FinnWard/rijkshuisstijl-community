<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Card as Link (React)

De `CardAsLink` is een card die als geheel een link is.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/card-as-link-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { CardAsLink } from '@rijkshuisstijl-community/card-as-link-react';
import { Heading } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <CardAsLink
    description="Vanaf 1 januari veranderen de regels voor de huurtoeslag."
    heading={<Heading level={3}>Nieuwe regels voor huurtoeslag</Heading>}
    href="/nieuws/huurtoeslag/"
    linkLabel="Lees het nieuwsbericht"
  />
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-card-as-link--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/card-as-link/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/card-as-link-react/no-side-effects`: die variant importeert geen CSS.
