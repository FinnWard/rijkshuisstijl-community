<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Listbox Option component

De `ListboxOption` is één optie (`role="option"`) in een [Listbox](?path=/docs/rhc-listbox--docs).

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
    <ListboxOption disabled>Flevoland</ListboxOption>
  </Listbox>
);
```

## Toegankelijkheid in de implementatie

- Zie de toegankelijkheid bij ' + sb('rhc-listbox', 'Listbox') + '.

## API Referentie

### ListboxOption

Overige attributen van `<li>` worden doorgegeven.

| Prop       | Type        | Default | Beschrijving                              |
| ---------- | ----------- | ------- | ----------------------------------------- |
| `selected` | `boolean`   | `false` | De optie is gekozen; zet `aria-selected`. |
| `active`   | `boolean`   | `false` | De optie heeft de virtuele focus.         |
| `disabled` | `boolean`   | `false` | De optie is niet te kiezen.               |
| `children` | `ReactNode` | -       | Tekst van de optie.                       |
