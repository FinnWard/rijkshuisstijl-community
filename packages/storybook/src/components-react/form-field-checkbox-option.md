<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Form Field Checkbox Option component

De `FormFieldCheckboxOption` is één checkbox met label, en optioneel een beschrijving en foutmelding. Gebruik hem los of binnen een [Form Field Checkbox Group](?path=/docs/rhc-form-field-checkbox-group--docs).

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
import { FormFieldCheckboxOption } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => <FormFieldCheckboxOption label="Ik ga akkoord met de voorwaarden" name="voorwaarden" />;
```

### Optie met beschrijving

```tsx
<FormFieldCheckboxOption
  description="We sturen je maximaal één e-mail per maand."
  label="Ik wil de nieuwsbrief ontvangen"
  name="nieuwsbrief"
/>
```

### Optie met foutmelding

De foutmelding wordt alleen getoond met `invalid`.

```tsx
<FormFieldCheckboxOption
  errorMessage="Je moet akkoord gaan met de voorwaarden."
  invalid
  label="Ik ga akkoord met de voorwaarden"
  name="voorwaarden"
  required
/>
```

## Toegankelijkheid in de implementatie

- Het label is gekoppeld aan de checkbox, en de beschrijving en foutmelding via `aria-describedby` (WCAG 1.3.1 en 3.3.1).
- `invalid` zet de ongeldige stijl op het veld; met `inputInvalid` markeer je alleen de checkbox zelf als ongeldig.
- Toetsenbord: `Tab` naar de checkbox, `Spatie` om aan en uit te zetten.

## API Referentie

### FormFieldCheckboxOption

Accepteert de props van `FormFieldCheckbox` uit de Utrecht component library.

| Prop             | Type                    | Default | Beschrijving                                 |
| ---------------- | ----------------------- | ------- | -------------------------------------------- |
| `label`          | `ReactNode`             | -       | Label van de checkbox. Verplicht.            |
| `description`    | `ReactNode`             | -       | Uitleg bij de optie.                         |
| `errorMessage`   | `ReactNode`             | -       | Foutmelding; alleen zichtbaar met `invalid`. |
| `invalid`        | `boolean`               | `false` | Het veld is ongeldig.                        |
| `inputInvalid`   | `boolean`               | `false` | Alleen de checkbox is ongeldig.              |
| `checked`        | `boolean`               | -       | Gecontroleerde waarde.                       |
| `defaultChecked` | `boolean`               | -       | Beginwaarde.                                 |
| `indeterminate`  | `boolean`               | `false` | Gedeeltelijk geselecteerd.                   |
| `disabled`       | `boolean`               | `false` | Uitgeschakeld.                               |
| `required`       | `boolean`               | `false` | Verplicht.                                   |
| `name`           | `string`                | -       | `name` van de checkbox.                      |
| `value`          | `string`                | -       | `value` van de checkbox.                     |
| `onChange`       | `ChangeEventHandler`    | -       | Wordt aangeroepen bij een wijziging.         |
| `inputRef`       | `Ref<HTMLInputElement>` | -       | Ref naar het input-element.                  |
