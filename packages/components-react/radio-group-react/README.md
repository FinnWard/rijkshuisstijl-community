<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Radio Group (React)

De `RadioGroup` is een `<div>` om een groep `Radio`-knoppen met hun labels.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/radio-group-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { RadioGroup } from '@rijkshuisstijl-community/radio-group-react';
import { Paragraph, Radio } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <>
    <Paragraph id="vraag-contact">Hoe wilt u contact?</Paragraph>
    <RadioGroup aria-labelledby="vraag-contact">
      <div>
        <Radio id="contact-email" name="contact" value="email" />
        <label htmlFor="contact-email">E-mail</label>
      </div>
      <div>
        <Radio id="contact-telefoon" name="contact" value="telefoon" />
        <label htmlFor="contact-telefoon">Telefoon</label>
      </div>
    </RadioGroup>
  </>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-radio-group--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/radio-group/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/radio-group-react/no-side-effects`: die variant importeert geen CSS.
