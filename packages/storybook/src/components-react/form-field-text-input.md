<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Form Field Text Input component

De `FormFieldTextInput` is een tekstveld (`<input>`) met label, en optioneel een beschrijving, foutmelding en status. Het is de RHC-versie van `FormFieldTextbox` uit de Utrecht component library.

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
import { FormFieldTextInput } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => <FormFieldTextInput label="Voornaam" name="voornaam" />;
```

### Tekstveld met label

Gebruik `autoComplete` voor gegevens over de gebruiker zelf.

```tsx
<FormFieldTextInput autoComplete="given-name" label="Voornaam" name="voornaam" />
```

### Tekstveld met beschrijving

```tsx
<FormFieldTextInput autoComplete="postal-code" description="Bijvoorbeeld 1234 AB" label="Postcode" name="postcode" />
```

### Tekstveld met foutmelding

```tsx
<FormFieldTextInput
  autoComplete="email"
  errorMessage="Vul een e-mailadres in, bijvoorbeeld naam@voorbeeld.nl."
  invalid
  label="E-mailadres"
  name="email"
  type="email"
/>
```

### Wachtwoord

```tsx
<FormFieldTextInput autoComplete="current-password" label="Wachtwoord" name="wachtwoord" type="password" />
```

### Alleen-lezen en uitgeschakeld

```tsx
<>
  <FormFieldTextInput defaultValue="123456789" label="BSN" name="bsn" readOnly />
  <FormFieldTextInput disabled label="Tussenvoegsel" name="tussenvoegsel" />
</>
```

## Toegankelijkheid in de implementatie

- Het label is gekoppeld aan het invoerveld; beschrijving, foutmelding en status via `aria-describedby` (WCAG 1.3.1 en 3.3.2).
- Gebruik `autoComplete` voor persoonsgegevens (WCAG 1.3.5).
- Toon een foutmelding in tekst en zet `invalid` (WCAG 3.3.1).
- Gebruik `placeholder` niet als vervanging van een label of beschrijving.
- `required` zet het HTML-attribuut en de browservalidatie; met `inputRequired` zet je alleen `aria-required`.

## API Referentie

### FormFieldTextInput

Accepteert de props van `FormFieldTextbox` uit de Utrecht component library.

| Prop            | Type                       | Default  | Beschrijving                                         |
| --------------- | -------------------------- | -------- | ---------------------------------------------------- |
| `label`         | `ReactNode`                | -        | Label van het tekstveld. Verplicht.                  |
| `name`          | `string`                   | -        | `name` van het invoerveld.                           |
| `type`          | `string`                   | `'text'` | Type invoerveld, zoals `email`, `tel` of `password`. |
| `autoComplete`  | `string`                   | -        | Doel van het veld voor automatisch invullen.         |
| `description`   | `ReactNode`                | -        | Uitleg bij het veld.                                 |
| `errorMessage`  | `ReactNode`                | -        | Foutmelding.                                         |
| `invalid`       | `boolean`                  | `false`  | Het veld is ongeldig.                                |
| `status`        | `ReactNode`                | -        | Statusmelding.                                       |
| `required`      | `boolean`                  | `false`  | Verplicht veld.                                      |
| `inputRequired` | `boolean`                  | `false`  | Zet alleen `aria-required`.                          |
| `disabled`      | `boolean`                  | `false`  | Uitgeschakeld.                                       |
| `readOnly`      | `boolean`                  | `false`  | Alleen-lezen.                                        |
| `value`         | `string`                   | -        | Gecontroleerde waarde.                               |
| `defaultValue`  | `string`                   | -        | Beginwaarde.                                         |
| `inputRef`      | `Ref<HTMLInputElement>`    | -        | Ref naar het input-element.                          |
| `inputDir`      | `'ltr' \| 'rtl' \| 'auto'` | -        | Schrijfrichting van het invoerveld.                  |
