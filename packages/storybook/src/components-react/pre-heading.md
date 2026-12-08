<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Pre-heading component

De `PreHeading` toont een korte tekst boven een kop, zoals "Stap 1 van 8". In de HTML staat de kop eerst en de pre-heading erna; met CSS staat de pre-heading visueel boven de kop.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/pre-heading-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Heading, PreHeading } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <PreHeading heading={<Heading level={1}>Persoonsgegevens</Heading>}>Stap 1 van 8</PreHeading>
);
```

### Pre-heading boven een kop

```tsx
<PreHeading heading={<Heading level={2}>Nieuwe regels voor huurtoeslag</Heading>}>Nieuwsbericht</PreHeading>
```

## Toegankelijkheid in de implementatie

- Omdat de kop in de HTML eerst staat, leest een schermlezer eerst de kop en dan de pre-heading. Zo blijft de kop goed te vinden bij navigeren op koppen (WCAG 1.3.1 en 1.3.2).
- Zet de informatie uit de pre-heading niet alleen daar als die nodig is om de kop te begrijpen.
- Gebruik per kop maximaal één pre-heading.

## API Referentie

### PreHeading

Overige attributen worden doorgegeven aan de container (`rhc-heading-container`).

| Prop       | Type                         | Default | Beschrijving                               |
| ---------- | ---------------------------- | ------- | ------------------------------------------ |
| `heading`  | `ReactElement<HeadingProps>` | -       | De kop; geef een `Heading` mee. Verplicht. |
| `children` | `ReactNode`                  | -       | Tekst van de pre-heading.                  |
