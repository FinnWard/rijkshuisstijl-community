<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Checkbox Group (React)

De `CheckboxGroup` is een container die een aantal `FormFieldCheckboxOption`-componenten onder elkaar zet.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/checkbox-group-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { CheckboxGroup } from '@rijkshuisstijl-community/checkbox-group-react';
import { FormFieldCheckboxOption } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <CheckboxGroup>
    <FormFieldCheckboxOption label="E-mail" name="contact" value="email" />
    <FormFieldCheckboxOption label="Telefoon" name="contact" value="telefoon" />
  </CheckboxGroup>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-checkbox-group--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/checkbox-group/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/checkbox-group-react/no-side-effects`: die variant importeert geen CSS.
