<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Hero (React)

De `Hero` is een opvallend blok bovenaan een pagina met een grote afbeelding, en een kop met bijschrift of eigen inhoud.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/hero-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { Hero } from '@rijkshuisstijl-community/hero-react';

export const Voorbeeld = () => (
  <Hero
    heading="Werken bij de Rijksoverheid"
    headingLevel={1}
    imageAlt=""
    imagePresentation
    imageSrc="/tulpen.jpg"
    subHeading="Bekijk de vacatures"
  />
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-hero--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/hero/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/hero-react/no-side-effects`: die variant importeert geen CSS.
