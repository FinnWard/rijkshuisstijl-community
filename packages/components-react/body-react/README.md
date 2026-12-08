<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Body (React)

De `Body` rendert de `<body>` van de pagina met de basisstijl van de huisstijl. Het package exporteert de Body van Utrecht.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/body-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { Body } from '@rijkshuisstijl-community/body-react';

export const Pagina = () => <Body>…</Body>;
```

## Documentatie

- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/body-react/no-side-effects`: die variant importeert geen CSS.
