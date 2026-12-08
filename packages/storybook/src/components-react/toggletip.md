<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Toggletip component

De `Toggletip` is een info-knop die bij een klik een korte toelichting toont. De component is gebouwd met `<details>` en `<summary>` en werkt dus zonder JavaScript.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/toggletip-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Toggletip } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => <Toggletip>Uw burgerservicenummer staat op uw paspoort of identiteitskaart.</Toggletip>;
```

### Toelichting bij een begrip

Zet de toggletip direct na het begrip of label dat hij toelicht. De inhoud komt in een `Paragraph`, dus geef alleen korte tekst mee.

```tsx
<>
  <label htmlFor="bsn">Burgerservicenummer</label>
  <Toggletip>Uw burgerservicenummer staat op uw paspoort of identiteitskaart.</Toggletip>
  <TextInput id="bsn" name="bsn" />
</>
```

## Anatomie

- **`details.rhc-toggletip`**: de buitenste wrapper.
- **`summary.rhc-toggletip__button`**: de knop met het info-icoon.
- **`div.rhc-toggletip__content`**: de toelichting, in een `Alert` van het type `info` met een `Paragraph`.

## Toegankelijkheid in de implementatie

- `<details>` en `<summary>` regelen de toetsenbordbediening: `Enter` of `Spatie` opent en sluit de toelichting (WCAG 2.1.1).
- Let op: de knop heeft nu de vaste naam "tooltip-content", die je niet kunt aanpassen. Schermlezers lezen dat letterlijk voor. Zorg dat de context duidelijk is uit het begrip ervoor (WCAG 2.4.6 en 4.1.2).
- Zet geen informatie in de toggletip die nodig is om een taak af te ronden; zet die gewoon in de tekst (WCAG 3.3.2).

## API Referentie

### Toggletip

Overige HTML-attributen worden doorgegeven aan de `<details>`.

| Prop        | Type                      | Default | Beschrijving                  |
| ----------- | ------------------------- | ------- | ----------------------------- |
| `children`  | `ReactNode`               | -       | De toelichting.               |
| `open`      | `boolean`                 | -       | Of de toelichting open staat. |
| `className` | `string`                  | -       | Extra CSS-classes.            |
| `ref`       | `Ref<HTMLDetailsElement>` | -       | Ref naar de `<details>`.      |
