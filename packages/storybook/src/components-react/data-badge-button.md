<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Data Badge Button component

De `DataBadgeButton` is een klikbare variant van de DataBadge. Hij werkt als toggle button, bijvoorbeeld om een filter aan of uit te zetten.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/data-badge-button-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { DataBadgeButton } from '@rijkshuisstijl-community/components-react';
import { useState } from 'react';

export const Voorbeeld = () => {
  const [pressed, setPressed] = useState(false);
  return (
    <DataBadgeButton pressed={pressed} onClick={() => setPressed(!pressed)}>
      Toeslagen
    </DataBadgeButton>
  );
};
```

### Filter aan- en uitzetten

Met `helperText` geef je schermlezergebruikers extra uitleg, gekoppeld via `aria-describedby`. Zorg dat de badge ook met het toetsenbord werkt.

```tsx
<DataBadgeButton
  helperText="Filter op onderwerp"
  pressed={pressed}
  onClick={toggle}
  onKeyDown={(event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle();
    }
  }}
>
  Toeslagen
</DataBadgeButton>
```

### Filter met icoon

```tsx
<DataBadgeButton icon={<Icon icon="kruis" />} iconAlign="end" pressed onClick={toggle}>
  Toeslagen
</DataBadgeButton>
```

### Meerdere filters

Zet meerdere filters in een groep met een naam.

```tsx
<div aria-label="Filter op onderwerp" role="group">
  {onderwerpen.map((onderwerp) => (
    <DataBadgeButton key={onderwerp} pressed={actief.includes(onderwerp)} onClick={() => toggle(onderwerp)}>
      {onderwerp}
    </DataBadgeButton>
  ))}
</div>
```

## Toegankelijkheid in de implementatie

- De component rendert een element met `role="button"`, `tabIndex={0}` en `aria-pressed`. Het is geen `<button>`: koppel `Enter` en `Spatie` zelf aan dezelfde actie als `onClick` (WCAG 2.1.1).
- De tekst blijft hetzelfde als de badge aan of uit staat; de staat komt uit `aria-pressed` (WCAG 4.1.2).
- Een icoon is decoratief; de betekenis moet uit de tekst blijken.
- Gebruik je de badges in een `CardAsLink`, verhoog dan de `z-index`, zodat ze boven de link van de card liggen.
- Nog niet beschikbaar: een uitgeschakelde staat.

## API Referentie

### DataBadgeButton

Overige HTML-attributen van het element worden doorgegeven.

| Prop         | Type               | Default   | Beschrijving                                                |
| ------------ | ------------------ | --------- | ----------------------------------------------------------- |
| `pressed`    | `boolean`          | `false`   | Filter staat aan; zet `aria-pressed`.                       |
| `helperText` | `ReactNode`        | -         | Visueel verborgen uitleg, gekoppeld via `aria-describedby`. |
| `icon`       | `ReactNode`        | -         | Icoon bij de tekst.                                         |
| `iconAlign`  | `'start' \| 'end'` | `'start'` | Plaats van het icoon.                                       |
| `children`   | `ReactNode`        | -         | Tekst van de badge.                                         |
