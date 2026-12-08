<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Form Field Radio component

De `FormFieldRadio` is één radio button met label, en optioneel een beschrijving en foutmelding. Gebruik hem binnen een [Form Field Radio Group](?path=/docs/rhc-form-field-radio-group--docs).

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/components-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { FormFieldRadio } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => <FormFieldRadio label="Huurwoning" name="woonsituatie" value="huur" />;
```

### Optie met beschrijving

```tsx
<FormFieldRadio description="Ook als je een kamer huurt." label="Huurwoning" name="woonsituatie" value="huur" />
```

## Toegankelijkheid in de implementatie

- Het label is gekoppeld aan de radio button; beschrijving en status via `aria-describedby` (WCAG 1.3.1).
- Geef alle radio buttons van één vraag dezelfde `name`, zodat de browser ze als groep behandelt.
- Met `radioRef` krijg je een ref naar het input-element, bijvoorbeeld om er de focus op te zetten.

## API Referentie

### FormFieldRadio

Overige props, zoals `name`, `value`, `checked` en `onChange`, worden doorgegeven aan de radio button.

| Prop           | Type                    | Default | Beschrijving                                                 |
| -------------- | ----------------------- | ------- | ------------------------------------------------------------ |
| `label`        | `ReactNode`             | -       | Label van de radio button. Verplicht.                        |
| `description`  | `ReactNode`             | -       | Uitleg bij de optie.                                         |
| `errorMessage` | `string`                | -       | Foutmelding; alleen zichtbaar met `invalid`.                 |
| `invalid`      | `boolean`               | `false` | Het veld is ongeldig.                                        |
| `inputInvalid` | `boolean`               | `false` | Alleen de radio button is ongeldig.                          |
| `status`       | `ReactNode`             | -       | Statusmelding.                                               |
| `radioRef`     | `Ref<HTMLInputElement>` | -       | Ref naar het input-element.                                  |
| `input`        | `ReactNode`             | -       | Eigen invoerelement in plaats van de standaard radio button. |
