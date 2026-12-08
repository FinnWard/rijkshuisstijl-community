<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Radio Button (React)

De `Radio` is een `<input type="radio">` met de styling van de huisstijl.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/radio-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { Radio } from '@rijkshuisstijl-community/radio-react';

export const Voorbeeld = () => (
  <div>
    <Radio id="bezorgen-ja" name="bezorgen" value="ja" />
    <label htmlFor="bezorgen-ja">Ja, bezorg het thuis</label>
  </div>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-radio--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/radio-button/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/radio-react/no-side-effects`: die variant importeert geen CSS.
