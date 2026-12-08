<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community File Input (React)

Met de `FileInput` kiest de gebruiker één of meer bestanden.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/file-input-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { FileInput } from '@rijkshuisstijl-community/file-input-react';

export const Voorbeeld = () => (
  <FileInput
    allowedFileTypes=".pdf,.jpg,.png"
    buttonText="Bestanden kiezen"
    fileSizeErrorMessage="Het bestand is groter dan 10 MB."
    fileTypeErrorMessage="Dit type bestand is niet toegestaan."
    maxFileSizeInBytes={10_000_000}
  />
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-fileinput--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/file-input/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/file-input-react/no-side-effects`: die variant importeert geen CSS.
