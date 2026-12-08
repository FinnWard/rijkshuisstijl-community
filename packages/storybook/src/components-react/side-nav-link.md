<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Side Navigation Link component

De `SideNavLink` is een link in een [Side Navigation](?path=/docs/rhc-sidenav--docs), met optioneel een icoon en een stijl voor de huidige pagina.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/side-nav-link-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

Zet de link altijd in een `SideNavItem` binnen een `SideNavList`.

```tsx
import { SideNav, SideNavItem, SideNavLink, SideNavList } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <SideNav aria-label="Mijn omgeving">
    <SideNavList>
      <SideNavItem>
        <SideNavLink href="/berichten/">Berichten</SideNavLink>
      </SideNavItem>
    </SideNavList>
  </SideNav>
);
```

### Huidige pagina

```tsx
<SideNavLink current href="/berichten/">
  Berichten
</SideNavLink>
```

### Links met en zonder icoon

`icon` is de id van een icoon uit de [icon set](?path=/docs/rhc-templates-default-icon-set--docs).

```tsx
<SideNavLink href="/agenda/" icon="kalender">
  Agenda
</SideNavLink>
```

## Toegankelijkheid in de implementatie

- `current` zet `aria-current="page"`. Je kunt ook zelf `aria-current` meegeven; elke waarde wordt dan `page` (WCAG 1.3.1).
- Het icoon is decoratief; de linktekst is de naam. Gebruik geen link met alleen een icoon (WCAG 1.1.1 en 2.4.4).
- Maak de linktekst duidelijk zonder de omringende tekst (WCAG 2.4.4).

## API Referentie

### SideNavLink

Overige HTML-attributen worden doorgegeven aan de `<a>`.

| Prop        | Type                     | Default | Beschrijving                                                   |
| ----------- | ------------------------ | ------- | -------------------------------------------------------------- |
| `href`      | `string`                 | -       | Het doel van de link.                                          |
| `current`   | `boolean`                | `false` | Markeert de link als huidige pagina met `aria-current="page"`. |
| `icon`      | `RHCIconID`              | -       | Icoon voor de tekst.                                           |
| `className` | `string`                 | -       | Extra CSS-classes.                                             |
| `ref`       | `Ref<HTMLAnchorElement>` | -       | Ref naar de `<a>`.                                             |
