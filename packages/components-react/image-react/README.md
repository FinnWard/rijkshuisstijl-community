<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Image (React)

De `Image` rendert een `<img>` die nooit breder of hoger wordt dan zijn container.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/image-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { Image } from '@rijkshuisstijl-community/image-react';

export const Voorbeeld = () => (
  <Image alt="Bollenveld met rijen rode, paarse en witte tulpen" height={763} src="/tulpen.jpg" width={640} />
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-image--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/image/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/image-react/no-side-effects`: die variant importeert geen CSS.
