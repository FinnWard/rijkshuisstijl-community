<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Rounded Corner (React)

`RoundedCorner` is een hulpcomponent die één afgeronde hoek toevoegt aan een blok, zoals de huisstijl dat bij veel componenten gebruikt.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/rounded-corner-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { RoundedCorner } from '@rijkshuisstijl-community/rounded-corner-react';
import { Paragraph } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <RoundedCorner position="start-start">
    <Paragraph>Inhoud met een afgeronde hoek linksboven.</Paragraph>
  </RoundedCorner>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-rounded-corner--docs)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/rounded-corner-react/no-side-effects`: die variant importeert geen CSS.
