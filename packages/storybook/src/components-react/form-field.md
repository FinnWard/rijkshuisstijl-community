<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Form Field component

De `FormField` zet een label, beschrijving, foutmelding, invoerveld en status in de juiste volgorde. Gebruik hem voor een invoerveld waarvoor nog geen kant-en-klare `FormField…`-component bestaat; anders gebruik je bijvoorbeeld [Form Field Text Input](?path=/docs/rhc-form-field-text-input--docs).

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/components-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

Het invoerveld geef je mee via `input`, niet als children. `id` is het `id` van het invoerveld: het label verwijst ernaar.

```tsx
import { FormField, TextInput } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <FormField
    descriptionId="iban-beschrijving"
    errorMessageId="iban-fout"
    id="iban"
    input={<TextInput id="iban" name="iban" />}
    label="IBAN"
    statusId="iban-status"
  />
);
```

### Formulierveld met label

```tsx
<FormField
  descriptionId="iban-beschrijving"
  errorMessageId="iban-fout"
  id="iban"
  input={<TextInput id="iban" name="iban" />}
  label="IBAN"
  statusId="iban-status"
/>
```

### Formulierveld met beschrijving

Zet de beschrijving zelf in een element met een `id`, en verwijs ernaar met `aria-describedby`.

```tsx
<FormField
  description={<span id="iban-beschrijving">Bijvoorbeeld NL00 BANK 0123 4567 89</span>}
  descriptionId="iban-beschrijving"
  errorMessageId="iban-fout"
  id="iban"
  input={<TextInput aria-describedby="iban-beschrijving" id="iban" name="iban" />}
  label="IBAN"
  statusId="iban-status"
/>
```

### Formulierveld met foutmelding

De foutmelding wordt alleen getoond als `invalid` ook aan staat.

```tsx
<FormField
  descriptionId="iban-beschrijving"
  errorMessage="Vul een geldig IBAN in, bijvoorbeeld NL00 BANK 0123 4567 89."
  errorMessageId="iban-fout"
  id="iban"
  input={<TextInput aria-describedby="iban-fout" id="iban" invalid name="iban" />}
  invalid
  label="IBAN"
  statusId="iban-status"
/>
```

## Toegankelijkheid in de implementatie

- Het label is een `<label>` met `htmlFor={id}`. Zorg dat `id` gelijk is aan het `id` van het invoerveld (WCAG 1.3.1 en 4.1.2).
- Koppel beschrijving, foutmelding en status aan het invoerveld met `aria-describedby` (WCAG 3.3.1 en 3.3.2).
- Zet `invalid` op de `FormField` én op het invoerveld, zodat het veld `aria-invalid` krijgt.
- Bekende beperking: `FormField` geeft geen overige HTML-attributen door, en de beschrijving krijgt nog geen `id`. Daardoor verwijst `aria-describedby` nu alleen betrouwbaar naar de foutmelding en de status.

## API Referentie

### FormField

| Prop             | Type        | Default | Beschrijving                                      |
| ---------------- | ----------- | ------- | ------------------------------------------------- |
| `label`          | `ReactNode` | -       | Tekst van het label. Verplicht.                   |
| `id`             | `string`    | -       | `id` van het invoerveld, voor het label.          |
| `input`          | `ReactNode` | -       | Het invoerveld. Verplicht.                        |
| `description`    | `ReactNode` | -       | Uitleg bij het veld.                              |
| `errorMessage`   | `string`    | -       | Foutmelding; alleen zichtbaar met `invalid`.      |
| `invalid`        | `boolean`   | `false` | Het veld is ongeldig.                             |
| `status`         | `ReactNode` | -       | Statusmelding onder het veld.                     |
| `descriptionId`  | `string`    | -       | `id` voor de beschrijving. Verplicht in het type. |
| `errorMessageId` | `string`    | -       | `id` van de foutmelding. Verplicht.               |
| `statusId`       | `string`    | -       | `id` van de status. Verplicht.                    |
| `children`       | `ReactNode` | -       | Extra inhoud na de status.                        |
