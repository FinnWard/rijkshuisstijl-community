<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Form Field Select component

De `FormFieldSelect` is een keuzelijst (`<select>`) met label, en optioneel een beschrijving, foutmelding en status. De opties geef je mee als array van strings of als `SelectOption`-children.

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
import { FormFieldSelect } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <FormFieldSelect label="Provincie" name="provincie" options={['Drenthe', 'Flevoland', 'Friesland', 'Gelderland']} />
);
```

### Keuzelijst

Gebruik `SelectOption` als children als de waarde en de tekst van een optie verschillen.

```tsx
import { FormFieldSelect, SelectOption } from '@rijkshuisstijl-community/components-react';

export const MetOpties = () => (
  <FormFieldSelect defaultValue="" label="Provincie" name="provincie">
    <SelectOption disabled value="">
      Kies een provincie
    </SelectOption>
    <SelectOption value="DR">Drenthe</SelectOption>
    <SelectOption value="FL">Flevoland</SelectOption>
  </FormFieldSelect>
);
```

### Keuzelijst met beschrijving

```tsx
<FormFieldSelect
  description="De provincie waar je op 1 januari woonde."
  label="Provincie"
  name="provincie"
  options={['Drenthe', 'Flevoland']}
/>
```

### Verplichte keuzelijst

Markeer een verplicht veld in het label. Let op: `required` wordt nu niet doorgegeven aan het `<select>`-element; controleer de keuze daarom zelf.

```tsx
<FormFieldSelect
  errorMessage="Kies een provincie."
  invalid={!provincie}
  label="Provincie (verplicht)"
  name="provincie"
  options={['Drenthe', 'Flevoland']}
/>
```

### Uitgeschakelde keuzelijst

```tsx
<FormFieldSelect disabled label="Provincie" name="provincie" options={['Drenthe']} value="Drenthe" />
```

## Toegankelijkheid in de implementatie

- Het label is gekoppeld aan het `<select>`; beschrijving, foutmelding en status via `aria-describedby` (WCAG 1.3.1 en 3.3.2).
- Toon een foutmelding in tekst en zet `invalid` (WCAG 3.3.1).
- Doe geen automatische actie bij het kiezen van een optie, zoals naar een andere pagina gaan (WCAG 3.2.2).
- Bekende beperking: `FormField` geeft geen overige HTML-attributen door, en de beschrijving krijgt nog geen `id`. Daardoor verwijst `aria-describedby` nu alleen betrouwbaar naar de foutmelding en de status.

## API Referentie

### FormFieldSelect

| Prop           | Type                                    | Default | Beschrijving                                                               |
| -------------- | --------------------------------------- | ------- | -------------------------------------------------------------------------- |
| `label`        | `ReactNode`                             | -       | Label van de keuzelijst. Verplicht.                                        |
| `name`         | `string`                                | -       | `name` van het `<select>`.                                                 |
| `options`      | `string[]`                              | -       | Opties als tekst; waarde en tekst zijn gelijk. Gebruik anders children.    |
| `description`  | `string`                                | -       | Uitleg bij de keuzelijst.                                                  |
| `errorMessage` | `string`                                | -       | Foutmelding; alleen zichtbaar met `invalid`.                               |
| `invalid`      | `boolean`                               | `false` | Het veld is ongeldig.                                                      |
| `status`       | `ReactNode`                             | -       | Statusmelding.                                                             |
| `disabled`     | `boolean`                               | `false` | Uitgeschakeld.                                                             |
| `value`        | `string`                                | -       | Gecontroleerde waarde.                                                     |
| `defaultValue` | `string`                                | -       | Beginwaarde.                                                               |
| `onChange`     | `ChangeEventHandler<HTMLSelectElement>` | -       | Wordt aangeroepen bij een wijziging. Ook `onInput`, `onBlur` en `onFocus`. |
| `selectRef`    | `Ref<HTMLSelectElement>`                | -       | Ref naar het `<select>`-element.                                           |
| `input`        | `ReactNode`                             | -       | Eigen invoerelement in plaats van het `<select>`.                          |

### SelectOption

Rendert een `<option>`; accepteert de attributen van `<option>`.
