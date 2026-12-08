<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Navigation List Item component

Het `NavigationListItem` is één item in een [Navigation List](?path=/docs/react-components-navigation-list--docs): een `<li>` met een link, een icoon, een titel en een beschrijving.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/navigation-list-item-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { NavigationList, NavigationListItem } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <NavigationList>
    <NavigationListItem
      description="Uw gegevens, familie en identiteitsbewijs"
      href="/identiteit/"
      icon="user"
      label="Identiteit"
    />
  </NavigationList>
);
```

## Toegankelijkheid in de implementatie

- Zie de toegankelijkheid bij [Navigation List](?path=/docs/react-components-navigation-list--docs).

## API Referentie

### NavigationListItem

Overige attributen van `<li>` worden doorgegeven.

| Prop          | Type                     | Default           | Beschrijving                    |
| ------------- | ------------------------ | ----------------- | ------------------------------- |
| `label`       | `ReactNode`              | -                 | Titel van het item. Verplicht.  |
| `description` | `ReactNode`              | -                 | Korte beschrijving. Verplicht.  |
| `href`        | `string`                 | -                 | Doel van de link. Verplicht.    |
| `icon`        | `RHCIconID \| ReactNode` | -                 | Icoon aan het begin. Verplicht. |
| `iconEnd`     | `RHCIconID \| ReactNode` | `'chevron-right'` | Icoon aan het einde.            |
