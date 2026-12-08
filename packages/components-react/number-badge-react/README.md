<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Number Badge (React)

De `NumberBadge` toont een getal, zoals het aantal nieuwe berichten.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/number-badge-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { NumberBadge } from '@rijkshuisstijl-community/number-badge-react';

export const Voorbeeld = () => <NumberBadge>3</NumberBadge>;
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-counter-badge--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/number-badge/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/number-badge-react/no-side-effects`: die variant importeert geen CSS.
