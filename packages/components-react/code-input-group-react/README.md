<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Code Input Group (React)

De `CodeInputGroup` toont een aantal losse invoervelden voor een verificatiecode.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/code-input-group-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { CodeInputGroup } from '@rijkshuisstijl-community/code-input-group-react';

export const Voorbeeld = () => (
  <CodeInputGroup codeLength={6} legend="Verificatiecode" onChange={(code) => console.log(code)} />
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-codeinput-group--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/code-input-group/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/code-input-group-react/no-side-effects`: die variant importeert geen CSS.
