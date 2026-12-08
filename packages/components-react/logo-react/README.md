<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Logo (React)

De `Logo` rendert een `<figure>` met een beeldmerk en optioneel de naam van de organisatie en een ondertitel.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/logo-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { Logo } from '@rijkshuisstijl-community/logo-react';

export const Voorbeeld = () => (
  <Logo organisation="Ministerie van Voorbeeldzaken">
    <img alt="" src="/embleem.svg" />
  </Logo>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-logo--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/logo/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/logo-react/no-side-effects`: die variant importeert geen CSS.
