<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Action Group (React)

De `ActionGroup` zet een aantal buttons of links die bij elkaar horen in een rij of kolom, met de juiste ruimte ertussen.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/action-group-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { ActionGroup } from '@rijkshuisstijl-community/action-group-react';
import { Button } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <ActionGroup>
    <Button purpose="primary">Volgende stap</Button>
    <Button purpose="secondary">Opslaan en later verder</Button>
  </ActionGroup>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-action-group--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/action-group/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/action-group-react/no-side-effects`: die variant importeert geen CSS.
