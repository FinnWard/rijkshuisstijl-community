<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Page Number Navigation component

De `PageNumberNavigation` toont links naar de pagina’s van een lange lijst, zoals zoekresultaten, met links naar de vorige en volgende pagina. Het is de Pagination van het Amsterdam Design System, met styling van de Rijkshuisstijl Community.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/page-number-navigation-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { PageNumberNavigation } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <PageNumberNavigation linkTemplate={(page) => `/zoeken?pagina=${page}`} page={3} totalPages={10} />
);
```

### Paginanummers met vorige en volgende

Met `maxVisiblePages` bepaal je hoeveel paginanummers zichtbaar zijn; de rest wordt weggelaten. Met `linkComponent` gebruik je de link van je router.

```tsx
import { PageNumberNavigation } from '@rijkshuisstijl-community/components-react';
import NextLink from 'next/link';

export const MetRouter = ({ pagina }: { pagina: number }) => (
  <PageNumberNavigation
    linkComponent={NextLink}
    linkTemplate={(page) => `/nieuws?pagina=${page}`}
    maxVisiblePages={5}
    page={pagina}
    totalPages={24}
    visuallyHiddenLabel="Paginering nieuwsberichten"
  />
);
```

## Toegankelijkheid in de implementatie

- De component is een `<nav>` met een visueel verborgen naam (standaard "Paginering"). Staan er twee op één pagina, geef ze dan elk een eigen `visuallyHiddenLabel` én een unieke `visuallyHiddenLabelId` (WCAG 2.4.1 en 4.1.1).
- De huidige pagina krijgt `aria-current="page"`.
- De links naar de vorige en volgende pagina hebben een visueel verborgen tekst ("Vorige pagina", "Volgende pagina").
- Laat de focus na het laden van een nieuwe pagina bovenaan de resultaten beginnen.

## API Referentie

### PageNumberNavigation

Overige attributen van `<nav>` worden doorgegeven.

| Prop                          | Type                                                     | Default                       | Beschrijving                                                  |
| ----------------------------- | -------------------------------------------------------- | ----------------------------- | ------------------------------------------------------------- |
| `totalPages`                  | `number`                                                 | -                             | Totaal aantal pagina’s. Verplicht.                            |
| `linkTemplate`                | `(page: number) => string`                               | -                             | Maakt de URL voor een paginanummer. Verplicht.                |
| `page`                        | `number`                                                 | `1`                           | Huidige pagina.                                               |
| `maxVisiblePages`             | `number`                                                 | `7`                           | Maximaal aantal zichtbare paginanummers; minimaal 5.          |
| `linkComponent`               | `ComponentType<AnchorHTMLAttributes<HTMLAnchorElement>>` | `'a'`                         | Component voor de paginanummers, zoals de link van je router. |
| `previousLabel`               | `string`                                                 | `'vorige'`                    | Zichtbare tekst van de link naar de vorige pagina.            |
| `previousVisuallyHiddenLabel` | `string`                                                 | `'Vorige pagina'`             | Toegankelijke naam van de link naar de vorige pagina.         |
| `nextLabel`                   | `string`                                                 | `'volgende'`                  | Zichtbare tekst van de link naar de volgende pagina.          |
| `nextVisuallyHiddenLabel`     | `string`                                                 | `'Volgende pagina'`           | Toegankelijke naam van de link naar de volgende pagina.       |
| `visuallyHiddenLabel`         | `string`                                                 | `'Paginering'`                | Toegankelijke naam van de navigatie.                          |
| `visuallyHiddenLabelId`       | `string`                                                 | `'ams-pagination-a11y-label'` | `id` van die naam; moet uniek zijn op de pagina.              |
