<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Expandable Checkbox Group component

De `ExpandableCheckboxGroup` toont een groep checkboxen waarvan een deel pas zichtbaar wordt als de gebruiker de lijst uitklapt. De extra opties staan in een `<details>`-element.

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
import { ExpandableCheckboxGroup } from '@rijkshuisstijl-community/components-react';
import { useState } from 'react';

const options = [
  { value: 'toeslagen', label: 'Toeslagen' },
  { value: 'belastingen', label: 'Belastingen' },
  { value: 'werk', label: 'Werk' },
  { value: 'wonen', label: 'Wonen' },
  { value: 'zorg', label: 'Zorg' },
];

export const Voorbeeld = () => {
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (value: string) =>
    setSelected((current) => (current.includes(value) ? current.filter((v) => v !== value) : [...current, value]));

  return (
    <ExpandableCheckboxGroup
      legend="Onderwerp"
      maxVisible={3}
      options={options}
      selectedOptions={selected}
      onOptionChange={toggle}
    />
  );
};
```

### Ingeklapte groep

Met `maxVisible` bepaal je hoeveel opties direct zichtbaar zijn. De rest staat achter een uitklaplink met het aantal extra opties.

```tsx
<ExpandableCheckboxGroup
  expandText="Meer onderwerpen"
  legend="Onderwerp"
  maxVisible={3}
  options={options}
  selectedOptions={selected}
  onOptionChange={toggle}
/>
```

### Uitgeklapte groep

Na het uitklappen toont de summary `closeText`. De extra opties staan in een groep met de naam uit `extraOptionsText`.

```tsx
<ExpandableCheckboxGroup
  closeText="Minder onderwerpen"
  expandText="Meer onderwerpen"
  extraOptionsText="Extra onderwerpen"
  legend="Onderwerp"
  maxVisible={3}
  options={options}
  selectedOptions={selected}
  onOptionChange={toggle}
/>
```

## Toegankelijkheid in de implementatie

- De groep staat in een `fieldset` met `legend` als naam (WCAG 1.3.1).
- Uitklappen werkt met het `<details>`/`<summary>`-element: bereikbaar met `Tab` en te openen met `Enter` of `Spatie`.
- Zet geselecteerde opties niet in het ingeklapte deel, of klap de groep open als er een geselecteerde optie in staat. Anders ziet de gebruiker niet wat er geselecteerd is.

## API Referentie

### ExpandableCheckboxGroup

Accepteert ook de props van `FormFieldCheckboxGroup`.

| Prop               | Type                                    | Default           | Beschrijving                                                         |
| ------------------ | --------------------------------------- | ----------------- | -------------------------------------------------------------------- |
| `legend`           | `ReactNode`                             | -                 | Naam van de groep. Verplicht.                                        |
| `options`          | `{ value: string; label: ReactNode }[]` | -                 | Alle opties. Verplicht.                                              |
| `selectedOptions`  | `string[]`                              | -                 | Waarden van de geselecteerde opties. Verplicht.                      |
| `onOptionChange`   | `(option: string) => void`              | -                 | Wordt aangeroepen met de waarde van de aangeklikte optie. Verplicht. |
| `maxVisible`       | `number`                                | `Infinity`        | Aantal opties dat direct zichtbaar is.                               |
| `expandText`       | `string`                                | `'Meer opties'`   | Tekst om uit te klappen; het aantal extra opties komt erachter.      |
| `closeText`        | `string`                                | `'Minder opties'` | Tekst om in te klappen.                                              |
| `extraOptionsText` | `string`                                | `'Extra opties'`  | Naam van de groep met extra opties.                                  |
