<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Checkbox component

De `Checkbox` rendert alleen het `<input type="checkbox">`. Voor een checkbox met label gebruik je [Form Field Checkbox Option](?path=/docs/rhc-form-field-checkbox-option--docs); gebruik de losse `Checkbox` alleen als je het label zelf koppelt.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/checkbox-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Checkbox } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <>
    <Checkbox id="voorwaarden" name="voorwaarden" />
    <label className="utrecht-form-label utrecht-form-label--checkbox" htmlFor="voorwaarden">
      Ik ga akkoord met de voorwaarden
    </label>
  </>
);
```

### Losse checkbox

```tsx
import { FormFieldCheckboxOption } from '@rijkshuisstijl-community/components-react';

export const LosseCheckbox = () => (
  <FormFieldCheckboxOption label="Ik ga akkoord met de voorwaarden" name="voorwaarden" required />
);
```

### Meerdere checkboxen

```tsx
import { FormFieldCheckboxGroup, FormFieldCheckboxOption } from '@rijkshuisstijl-community/components-react';

export const MeerdereCheckboxen = () => (
  <FormFieldCheckboxGroup label="Welke toeslagen ontvang je?">
    <FormFieldCheckboxOption label="Huurtoeslag" name="toeslag" value="huur" />
    <FormFieldCheckboxOption label="Zorgtoeslag" name="toeslag" value="zorg" />
  </FormFieldCheckboxGroup>
);
```

### Gedeeltelijk geselecteerd

`indeterminate` zet de eigenschap `indeterminate` van het input-element. Gebruik dit voor een checkbox die een deel van de onderliggende opties selecteert.

```tsx
<Checkbox aria-controls="opties" checked={false} indeterminate onChange={selecteerAlles} />
```

## Toegankelijkheid in de implementatie

- Koppel altijd een label: via `FormFieldCheckboxOption`, of met `id` en een `<label htmlFor>` (WCAG 1.3.1, 3.3.2 en 4.1.2).
- Gebruik `invalid` samen met een foutmelding in tekst; `invalid` zet `aria-invalid` (WCAG 3.3.1).
- `required` zet het HTML-attribuut; met `inputRequired` zet je alleen `aria-required`, zonder de browservalidatie.
- Toetsenbord: met `Tab` naar de checkbox, met `Spatie` aan- en uitzetten.

## API Referentie

### Checkbox

Overige attributen van `<input>`, behalve `type`, worden doorgegeven.

| Prop             | Type      | Default | Beschrijving                                         |
| ---------------- | --------- | ------- | ---------------------------------------------------- |
| `checked`        | `boolean` | -       | Gecontroleerde waarde.                               |
| `defaultChecked` | `boolean` | -       | Beginwaarde.                                         |
| `indeterminate`  | `boolean` | `false` | Gedeeltelijk geselecteerd.                           |
| `invalid`        | `boolean` | `false` | Ongeldige waarde; zet `aria-invalid`.                |
| `required`       | `boolean` | `false` | Verplicht veld.                                      |
| `inputRequired`  | `boolean` | `false` | Zet alleen `aria-required`.                          |
| `disabled`       | `boolean` | `false` | Uitgeschakeld.                                       |
| `appearance`     | `string`  | -       | Alternatieve weergave van de Utrecht-basiscomponent. |
