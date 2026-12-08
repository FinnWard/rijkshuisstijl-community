<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Figure (React)

De `Figure` rendert een `<figure>` met een afbeelding of ander beeld, en een optioneel bijschrift met `FigureCaption`.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/figure-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { Figure, FigureCaption } from '@rijkshuisstijl-community/figure-react';
import { Image } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Figure>
    <Image alt="Bollenveld met rijen rode, paarse en witte tulpen" src="/tulpen.jpg" />
    <FigureCaption>Tulpenvelden bij Lisse in april.</FigureCaption>
  </Figure>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-figure--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/figure/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/figure-react/no-side-effects`: die variant importeert geen CSS.
