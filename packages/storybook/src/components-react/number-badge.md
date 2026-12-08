<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Number Badge component

De `NumberBadge` toont een getal, zoals het aantal nieuwe berichten. Hij is gebaseerd op de Number Badge candidate van NL Design System.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/number-badge-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { NumberBadge } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => <NumberBadge>3</NumberBadge>;
```

### Aantal bij een link

Met `value` rendert de badge een `<data>`-element met een machineleesbare waarde.

```tsx
<Link href="/berichten/">
  Berichten <NumberBadge value={3}>3</NumberBadge>
</Link>
```

### Aantal met toelichting voor schermlezers

Met `label` lezen schermlezers de toelichting voor in plaats van alleen het getal. Het getal is dan verborgen voor schermlezers, en de toelichting visueel verborgen.

```tsx
<Link href="/berichten/">
  Berichten{' '}
  <NumberBadge label="3 ongelezen berichten" value={3}>
    3
  </NumberBadge>
</Link>
```

## Toegankelijkheid in de implementatie

- Een los getal is vaak niet duidelijk voor schermlezers. Geef een `label` met de betekenis, zoals "3 ongelezen berichten" (WCAG 1.1.1 en 2.4.4).
- Verandert het getal terwijl de gebruiker op de pagina is, meld de wijziging dan in een live region (WCAG 4.1.3).

## API Referentie

### NumberBadge

Overige attributen van `<data>` (met `value`) of `<span>` worden doorgegeven.

| Prop       | Type               | Default | Beschrijving                                          |
| ---------- | ------------------ | ------- | ----------------------------------------------------- |
| `value`    | `string \| number` | -       | Machineleesbare waarde; rendert een `<data>`-element. |
| `label`    | `ReactNode`        | -       | Toelichting voor schermlezers.                        |
| `children` | `ReactNode`        | -       | Het zichtbare getal.                                  |
