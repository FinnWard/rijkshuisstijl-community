<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Side Navigation component

De `SideNav` is een `<nav>` voor navigatie aan de zijkant van de pagina, bijvoorbeeld binnen een onderdeel van de website. Je bouwt de inhoud met `SideNavList`, `SideNavItem` en [SideNavLink](?path=/docs/rhc-sidenavlink--docs).

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/side-nav-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { SideNav, SideNavItem, SideNavLink, SideNavList } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <SideNav heading="Mijn omgeving">
    <SideNavList>
      <SideNavItem>
        <SideNavLink href="/overzicht/">Overzicht</SideNavLink>
      </SideNavItem>
      <SideNavItem>
        <SideNavLink href="/berichten/">Berichten</SideNavLink>
      </SideNavItem>
    </SideNavList>
  </SideNav>
);
```

### Navigatie aan de zijkant

Met `heading` krijgt de navigatie een zichtbare kop, die ook de naam van de `<nav>` wordt. Staan er meer side navs op de pagina, geef dan elke een eigen `headingId`. Zonder `heading` geef je de navigatie een naam met `aria-label`.

```tsx
<SideNav aria-label="Onderwerpen">
  <SideNavList>…</SideNavList>
</SideNav>
```

### Huidige pagina

Zet `current` op de link naar de huidige pagina; die krijgt dan `aria-current="page"`.

```tsx
<SideNavItem>
  <SideNavLink current href="/berichten/">
    Berichten
  </SideNavLink>
</SideNavItem>
```

### Links met en zonder icoon

Met `icon` zet je een icoon voor de tekst. Gebruik iconen voor alle links of voor geen enkele.

```tsx
<SideNavList>
  <SideNavItem>
    <SideNavLink href="/" icon="home">
      Overzicht
    </SideNavLink>
  </SideNavItem>
  <SideNavItem>
    <SideNavLink href="/berichten/" icon="inbox">
      Berichten
    </SideNavLink>
  </SideNavItem>
</SideNavList>
```

## Anatomie

- **`SideNav`**: `<nav class="rhc-side-nav">` met optioneel een `<h2 class="rhc-side-nav__heading">`.
- **`SideNavList`**: `<ul class="rhc-side-nav__list">`.
- **`SideNavItem`**: `<li class="rhc-side-nav__item">`.
- **`SideNavLink`**: `<a class="rhc-side-nav__link">` met optioneel een icoon.

## Toegankelijkheid in de implementatie

- De `SideNav` is een `<nav>`-landmark. Met `heading` krijgt hij een naam via `aria-labelledby`; anders geef je zelf een `aria-label` (WCAG 1.3.1, 2.4.1 en 4.1.2).
- De kop in de `SideNav` is een `<h2>` met `aria-hidden="true"`: hij noemt de landmark, maar staat niet in de koppenstructuur.
- `headingId` is standaard `rhc-side-nav-heading`. Gebruik een unieke waarde als er meer dan één side nav op de pagina staat (WCAG 4.1.1).
- Gebruik `current` en niet alleen een andere stijl voor de huidige pagina (WCAG 1.4.1).

## API Referentie

### SideNav

Overige HTML-attributen worden doorgegeven aan de `<nav>`.

| Prop        | Type               | Default                  | Beschrijving                                              |
| ----------- | ------------------ | ------------------------ | --------------------------------------------------------- |
| `heading`   | `ReactNode`        | -                        | Kop boven de navigatie; wordt ook de naam van de `<nav>`. |
| `headingId` | `string`           | `'rhc-side-nav-heading'` | Id van de kop, gebruikt voor `aria-labelledby`.           |
| `className` | `string`           | -                        | Extra CSS-classes.                                        |
| `ref`       | `Ref<HTMLElement>` | -                        | Ref naar de `<nav>`.                                      |

### SideNavList

Een `<ul class="rhc-side-nav__list">`. Overige HTML-attributen worden doorgegeven.

### SideNavItem

Een `<li class="rhc-side-nav__item">`. Overige HTML-attributen worden doorgegeven.

### SideNavLink

Zie [Side Navigation Link](?path=/docs/rhc-sidenavlink--docs).
