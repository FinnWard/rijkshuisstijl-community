<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Accordion (React)

De `AccordionProvider` rendert een groep inklapbare secties op basis van een array met data.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/accordion-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { AccordionProvider } from '@rijkshuisstijl-community/accordion-react';

export const Voorbeeld = () => (
  <AccordionProvider
    sections={[
      { label: 'Wat is de Rijkshuisstijl?', body: 'De huisstijl van de Rijksoverheid.' },
      { label: 'Wie mag de componenten gebruiken?', body: 'Iedereen: de code is open source.' },
    ]}
  />
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-accordion--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/accordion/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/accordion-react/no-side-effects`: die variant importeert geen CSS.
