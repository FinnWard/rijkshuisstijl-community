<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Listbox component

De `Listbox` toont een lijst met opties (`role="listbox"`) waaruit de gebruiker kiest. Het is een bouwsteen voor eigen keuzecomponenten, zoals een combobox. De component regelt de weergave en de ARIA-attributen; toetsenbordbediening en selectie bouw je zelf.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/listbox-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Listbox, ListboxOption } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Listbox aria-label="Provincie">
    <ListboxOption selected>Drenthe</ListboxOption>
    <ListboxOption>Flevoland</ListboxOption>
    <ListboxOption>Friesland</ListboxOption>
  </Listbox>
);
```

### Opties in groepen

```tsx
import { Listbox, ListboxOption, ListboxOptionGroup } from '@rijkshuisstijl-community/components-react';

export const MetGroepen = () => (
  <Listbox aria-label="Gemeente">
    <ListboxOptionGroup label="Utrecht">
      <ListboxOption>Amersfoort</ListboxOption>
      <ListboxOption>Utrecht</ListboxOption>
    </ListboxOptionGroup>
  </Listbox>
);
```

### Meerdere opties kiezen

```tsx
<Listbox aria-label="Onderwerpen" multiple>
  <ListboxOption selected>Toeslagen</ListboxOption>
  <ListboxOption selected>Belastingen</ListboxOption>
  <ListboxOption>Werk</ListboxOption>
</Listbox>
```

## Toegankelijkheid in de implementatie

- Geef de listbox een naam met `aria-label` of `aria-labelledby` (WCAG 4.1.2).
- De component heeft geen toetsenbordbediening. Bouw die zelf volgens het [listbox-patroon van de ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/): pijltjestoetsen verplaatsen de focus, `Spatie` of `Enter` kiest een optie (WCAG 2.1.1).
- Heb je geen eigen gedrag nodig, gebruik dan een `<select>` met ' + sb('rhc-form-field-select', 'Form Field Select') + '.

## API Referentie

### Listbox

Overige HTML-attributen van het element worden doorgegeven.

| Prop       | Type      | Default | Beschrijving                                        |
| ---------- | --------- | ------- | --------------------------------------------------- |
| `multiple` | `boolean` | `false` | Meerdere opties kiezen; zet `aria-multiselectable`. |
| `disabled` | `boolean` | `false` | Uitgeschakeld.                                      |
| `invalid`  | `boolean` | `false` | Ongeldige keuze; zet `aria-invalid`.                |
| `readOnly` | `boolean` | `false` | Alleen-lezen; zet `aria-readonly`.                  |
| `required` | `boolean` | `false` | Verplicht; zet `aria-required`.                     |

### ListboxOptionGroup

| Prop    | Type        | Default | Beschrijving       |
| ------- | ----------- | ------- | ------------------ |
| `label` | `ReactNode` | -       | Naam van de groep. |

### ListboxOption

Overige attributen van `<li>` worden doorgegeven.

| Prop       | Type        | Default | Beschrijving                              |
| ---------- | ----------- | ------- | ----------------------------------------- |
| `selected` | `boolean`   | `false` | De optie is gekozen; zet `aria-selected`. |
| `active`   | `boolean`   | `false` | De optie heeft de virtuele focus.         |
| `disabled` | `boolean`   | `false` | De optie is niet te kiezen.               |
| `children` | `ReactNode` | -       | Tekst van de optie.                       |
