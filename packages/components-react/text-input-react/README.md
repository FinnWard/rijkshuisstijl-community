<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Text Input (React)

De `TextInput` is een `<input>` voor één regel tekst, met de styling van de huisstijl.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/text-input-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { TextInput } from '@rijkshuisstijl-community/text-input-react';

export const Voorbeeld = () => (
  <>
    <label htmlFor="achternaam">Achternaam</label>
    <TextInput id="achternaam" name="achternaam" />
  </>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-text-input--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/text-input/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/text-input-react/no-side-effects`: die variant importeert geen CSS.
