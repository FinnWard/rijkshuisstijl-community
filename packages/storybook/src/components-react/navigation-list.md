<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Navigation List component

De `NavigationList` is een lijst (`<ul>`) met grote, klikbare navigatie-items. Elk `NavigationListItem` is een link met een icoon, titel en korte beschrijving.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/navigation-list-react`.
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
    <NavigationListItem
      description="Uw inkomen, toeslagen, bijdragen en belastingen"
      href="/financien/"
      icon="currency-euro"
      label="Financiën"
    />
  </NavigationList>
);
```

### Lijst met navigatie-items

Geef de lijst een naam als er meer navigatie op de pagina staat.

```tsx
<nav aria-label="Onderwerpen">
  <NavigationList>
    <NavigationListItem
      description="Uw gegevens, familie en identiteitsbewijs"
      href="/identiteit/"
      icon="user"
      label="Identiteit"
    />
  </NavigationList>
</nav>
```

### Item met eigen icoon aan het einde

Met `iconEnd` vervang je de pijl, bijvoorbeeld door een icoon voor een externe link.

```tsx
<NavigationListItem
  description="Op de website van de Belastingdienst"
  href="https://www.belastingdienst.nl/"
  icon="currency-euro"
  iconEnd="externe-link"
  label="Belastingaangifte"
/>
```

### Lijst in een smalle ruimte

```tsx
<div style={{ maxInlineSize: '20rem' }}>
  <NavigationList>…</NavigationList>
</div>
```

## Toegankelijkheid in de implementatie

- De lijst is een `<ul>`; elk item is een `<li>` met één link. De titel en de beschrijving samen vormen de linktekst (WCAG 2.4.4).
- De iconen zijn decoratief. Gaat een link naar een andere website, vermeld dat dan ook in de tekst, niet alleen met `iconEnd`.

## API Referentie

### NavigationList

Overige attributen van `<ul>` worden doorgegeven.

| Prop       | Type        | Default | Beschrijving                         |
| ---------- | ----------- | ------- | ------------------------------------ |
| `children` | `ReactNode` | -       | De `NavigationListItem`-componenten. |

### NavigationListItem

Overige attributen van `<li>` worden doorgegeven.

| Prop          | Type                     | Default           | Beschrijving                    |
| ------------- | ------------------------ | ----------------- | ------------------------------- |
| `label`       | `ReactNode`              | -                 | Titel van het item. Verplicht.  |
| `description` | `ReactNode`              | -                 | Korte beschrijving. Verplicht.  |
| `href`        | `string`                 | -                 | Doel van de link. Verplicht.    |
| `icon`        | `RHCIconID \| ReactNode` | -                 | Icoon aan het begin. Verplicht. |
| `iconEnd`     | `RHCIconID \| ReactNode` | `'chevron-right'` | Icoon aan het einde.            |
