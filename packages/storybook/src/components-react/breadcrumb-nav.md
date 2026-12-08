<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Breadcrumb Navigation component

De `BreadcrumbNav` toont waar de huidige pagina zich in de structuur van de website bevindt, als een `<nav>` met een geordende lijst links.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/breadcrumb-nav-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { BreadcrumbNav, BreadcrumbNavLink } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <BreadcrumbNav label="Kruimelpad">
    <BreadcrumbNavLink href="/" index={0} rel="home">
      Home
    </BreadcrumbNavLink>
    <BreadcrumbNavLink href="/toeslagen/" index={1}>
      Toeslagen
    </BreadcrumbNavLink>
  </BreadcrumbNav>
);
```

### Kruimelpad met huidige pagina

Markeer het laatste item met `current`. De link krijgt dan `aria-current="page"`.

```tsx
import {
  BreadcrumbNav,
  BreadcrumbNavLink,
  BreadcrumbNavSeparator,
  Icon,
} from '@rijkshuisstijl-community/components-react';

export const MetHuidigePagina = () => (
  <BreadcrumbNav label="Kruimelpad">
    <BreadcrumbNavLink href="/" index={0} rel="home">
      Home
    </BreadcrumbNavLink>
    <BreadcrumbNavSeparator>
      <Icon icon="chevron-right" />
    </BreadcrumbNavSeparator>
    <BreadcrumbNavLink href="/toeslagen/" index={1} rel="up">
      Toeslagen
    </BreadcrumbNavLink>
    <BreadcrumbNavSeparator>
      <Icon icon="chevron-right" />
    </BreadcrumbNavSeparator>
    <BreadcrumbNavLink current href="/toeslagen/huurtoeslag/" index={2}>
      Huurtoeslag
    </BreadcrumbNavLink>
  </BreadcrumbNav>
);
```

### Kruimelpad op een klein scherm

Toon op een klein scherm alleen het niveau boven de huidige pagina.

```tsx
<BreadcrumbNav label="Kruimelpad">
  <BreadcrumbNavLink href="/toeslagen/" index={0} rel="up">
    Terug naar Toeslagen
  </BreadcrumbNavLink>
</BreadcrumbNav>
```

## Toegankelijkheid in de implementatie

- `label` wordt de toegankelijke naam van de `<nav>`. Gebruik een naam die verschilt van die van andere navigatie op de pagina, zoals "Kruimelpad" (WCAG 2.4.1 en 4.1.2).
- Zet `current` op de link naar de huidige pagina, zodat schermlezers "huidige pagina" voorlezen.
- Separators zijn decoratief en worden niet voorgelezen; zet er geen betekenisvolle tekst in.

## API Referentie

### BreadcrumbNav

Overige HTML-attributen van het element worden doorgegeven.

| Prop           | Type        | Default | Beschrijving                                          |
| -------------- | ----------- | ------- | ----------------------------------------------------- |
| `label`        | `ReactNode` | -       | Toegankelijke naam van de navigatie.                  |
| `headingLevel` | `number`    | -       | Niveau van een visueel verborgen kop met het `label`. |
| `appearance`   | `string`    | -       | Alternatieve weergave van de Utrecht-basiscomponent.  |

### BreadcrumbNavLink

| Prop       | Type            | Default | Beschrijving                                                |
| ---------- | --------------- | ------- | ----------------------------------------------------------- |
| `href`     | `string`        | -       | Doel van de link. Verplicht.                                |
| `index`    | `number`        | -       | Positie in het kruimelpad, voor de gestructureerde data.    |
| `current`  | `boolean`       | `false` | Link naar de huidige pagina; rendert `aria-current="page"`. |
| `active`   | `boolean`       | `false` | Toont de link in de actieve stijl.                          |
| `rel`      | `string`        | -       | Relatie met de huidige pagina, zoals `home` of `up`.        |
| `disabled` | `boolean`       | `false` | Link is niet te gebruiken.                                  |
| `Link`     | `ComponentType` | -       | Eigen linkcomponent, bijvoorbeeld de link van je router.    |

### BreadcrumbNavSeparator

Scheidingsteken tussen twee links, meestal een `Icon`.
