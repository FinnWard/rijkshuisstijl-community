<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Form Field Textarea component

De `FormFieldTextarea` is een tekstvak (`<textarea>`) met label, en optioneel een beschrijving, foutmelding en status.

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
import { FormFieldTextarea } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => <FormFieldTextarea label="Toelichting" name="toelichting" />;
```

### Tekstvak met label

```tsx
<FormFieldTextarea label="Toelichting" name="toelichting" rows={6} />
```

### Tekstvak met beschrijving

```tsx
<FormFieldTextarea
  description="Beschrijf in een paar zinnen waarom je bezwaar maakt."
  label="Reden van bezwaar"
  maxLength={2000}
  name="reden"
/>
```

### Tekstvak met foutmelding

```tsx
<FormFieldTextarea errorMessage="Vul de reden van je bezwaar in." invalid label="Reden van bezwaar" name="reden" />
```

## Toegankelijkheid in de implementatie

- Het label is gekoppeld aan het tekstvak; beschrijving, foutmelding en status via `aria-describedby` (WCAG 1.3.1 en 3.3.2).
- Toon een maximumlengte ook in tekst, en houd de gebruiker op de hoogte van het aantal resterende tekens met `status`.
- Toon een foutmelding in tekst en zet `invalid` (WCAG 3.3.1).

## API Referentie

### FormFieldTextarea

Accepteert de props van `FormFieldTextarea` uit de Utrecht component library.

| Prop            | Type                       | Default | Beschrijving                       |
| --------------- | -------------------------- | ------- | ---------------------------------- |
| `label`         | `ReactNode`                | -       | Label van het tekstvak. Verplicht. |
| `name`          | `string`                   | -       | `name` van het tekstvak.           |
| `description`   | `ReactNode`                | -       | Uitleg bij het veld.               |
| `errorMessage`  | `ReactNode`                | -       | Foutmelding.                       |
| `invalid`       | `boolean`                  | `false` | Het veld is ongeldig.              |
| `status`        | `ReactNode`                | -       | Statusmelding.                     |
| `rows`          | `number`                   | -       | Aantal zichtbare regels.           |
| `maxLength`     | `number`                   | -       | Maximaal aantal tekens.            |
| `required`      | `boolean`                  | `false` | Verplicht veld.                    |
| `inputRequired` | `boolean`                  | `false` | Zet alleen `aria-required`.        |
| `disabled`      | `boolean`                  | `false` | Uitgeschakeld.                     |
| `readOnly`      | `boolean`                  | `false` | Alleen-lezen.                      |
| `value`         | `string`                   | -       | Gecontroleerde waarde.             |
| `defaultValue`  | `string`                   | -       | Beginwaarde.                       |
| `inputRef`      | `Ref<HTMLTextAreaElement>` | -       | Ref naar het textarea-element.     |
