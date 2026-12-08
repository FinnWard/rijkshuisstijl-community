<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Alert (React)

De `Alert` toont een kort bericht over de huidige taak van de gebruiker, met een icoon en kleur die passen bij het `type`.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/alert-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { Alert } from '@rijkshuisstijl-community/alert-react';
import { Heading, Paragraph } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Alert type="info">
    <Heading appearanceLevel={5} level={2}>
      Let op
    </Heading>
    <Paragraph>Je aanvraag is nog niet verstuurd.</Paragraph>
  </Alert>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-alert--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/alert/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/alert-react/no-side-effects`: die variant importeert geen CSS.
