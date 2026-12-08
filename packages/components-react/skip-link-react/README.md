<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Skip Link (React)

De `SkipLink` is een link naar een andere plek op dezelfde pagina, meestal de hoofdinhoud.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/skip-link-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { SkipLink } from '@rijkshuisstijl-community/skip-link-react';

export const Voorbeeld = () => <SkipLink href="#main">Ga direct naar de inhoud</SkipLink>;
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rijkshuisstijl-skip-link--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/skip-link/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/skip-link-react/no-side-effects`: die variant importeert geen CSS.
