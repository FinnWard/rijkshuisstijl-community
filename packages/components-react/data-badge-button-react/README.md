<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Data Badge Button (React)

De `DataBadgeButton` is een klikbare variant van de DataBadge.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/data-badge-button-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { DataBadgeButton } from '@rijkshuisstijl-community/data-badge-button-react';
import { useState } from 'react';

export const Voorbeeld = () => {
  const [pressed, setPressed] = useState(false);
  return (
    <DataBadgeButton pressed={pressed} onClick={() => setPressed(!pressed)}>
      Toeslagen
    </DataBadgeButton>
  );
};
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-data-badge-button--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/data-badge-button/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/data-badge-button-react/no-side-effects`: die variant importeert geen CSS.
