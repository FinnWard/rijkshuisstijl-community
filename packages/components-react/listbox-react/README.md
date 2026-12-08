<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Listbox (React)

De `Listbox` toont een lijst met opties (`role="listbox"`) waaruit de gebruiker kiest.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/listbox-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { Listbox, ListboxOption } from '@rijkshuisstijl-community/listbox-react';

export const Voorbeeld = () => (
  <Listbox aria-label="Provincie">
    <ListboxOption selected>Drenthe</ListboxOption>
    <ListboxOption>Flevoland</ListboxOption>
    <ListboxOption>Friesland</ListboxOption>
  </Listbox>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-listbox--docs)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/listbox-react/no-side-effects`: die variant importeert geen CSS.
