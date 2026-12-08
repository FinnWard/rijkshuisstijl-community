<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Fieldset (React)

De `Fieldset` groepeert formuliervelden die bij elkaar horen in een `<fieldset>` met een `<legend>`.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/fieldset-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { Fieldset } from '@rijkshuisstijl-community/fieldset-react';
import { FormFieldTextInput } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Fieldset legend="Je adres">
    <FormFieldTextInput autoComplete="postal-code" label="Postcode" name="postcode" />
    <FormFieldTextInput label="Huisnummer" name="huisnummer" />
  </Fieldset>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-fieldset--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/fieldset/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/fieldset-react/no-side-effects`: die variant importeert geen CSS.
