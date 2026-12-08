<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Text Area (React)

De `Textarea` is een `<textarea>` voor tekst van meer dan één regel, met de styling van de huisstijl.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/textarea-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { Textarea } from '@rijkshuisstijl-community/textarea-react';

export const Voorbeeld = () => (
  <>
    <label htmlFor="toelichting">Toelichting</label>
    <Textarea id="toelichting" name="toelichting" rows={5} />
  </>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-textarea--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/text-area/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/textarea-react/no-side-effects`: die variant importeert geen CSS.
