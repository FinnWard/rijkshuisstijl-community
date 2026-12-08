<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Drawer (React)

De `Drawer` is een paneel dat aan de rand van het scherm opent.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/drawer-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { Drawer } from '@rijkshuisstijl-community/drawer-react';
import { Button, Heading, Paragraph } from '@rijkshuisstijl-community/components-react';
import { useState } from 'react';

export const Voorbeeld = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button purpose="secondary" onClick={() => setOpen(true)}>
        Filters
      </Button>
      <Drawer aria-labelledby="drawer-kop" open={open}>
        <Heading id="drawer-kop" level={2}>
          Filters
        </Heading>
        <Paragraph>…</Paragraph>
        <Button purpose="subtle" onClick={() => setOpen(false)}>
          Sluiten
        </Button>
      </Drawer>
    </>
  );
};
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-drawer--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/drawer/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/drawer-react/no-side-effects`: die variant importeert geen CSS.
