<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Toggletip (React)

De `Toggletip` is een info-knop die bij een klik een korte toelichting toont.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/toggletip-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { Toggletip } from '@rijkshuisstijl-community/toggletip-react';

export const Voorbeeld = () => <Toggletip>Uw burgerservicenummer staat op uw paspoort of identiteitskaart.</Toggletip>;
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-toggletip--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/toggletip/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/toggletip-react/no-side-effects`: die variant importeert geen CSS.
