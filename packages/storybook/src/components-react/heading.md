<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Heading component

De `Heading` rendert een kop van niveau 1 tot en met 5. Met `level` kies je het HTML-element, met `appearanceLevel` het uiterlijk.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/heading-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

Er is ook een Twig-versie: `{% include '@rhc/Heading.twig' with { level: 1, appearance: 3, children: 'Huurtoeslag' } %}`.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Heading } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => <Heading level={1}>Huurtoeslag aanvragen</Heading>;
```

### Koppenstructuur

Gebruik één `h1` per pagina, en sla geen niveaus over.

```tsx
<>
  <Heading level={1}>Huurtoeslag</Heading>
  <Heading level={2}>Wie kan huurtoeslag krijgen?</Heading>
  <Heading level={3}>Voorwaarden voor je inkomen</Heading>
  <Heading level={2}>Hoe vraag je huurtoeslag aan?</Heading>
</>
```

### Kopniveau los van het uiterlijk

Is het juiste niveau voor de structuur visueel te groot of te klein, pas dan alleen het uiterlijk aan. Deze kop blijft een `<h2>` voor schermlezers, maar ziet eruit als een `<h4>`.

```tsx
<Heading appearanceLevel={4} level={2}>
  Veelgevraagd
</Heading>
```

## Toegankelijkheid in de implementatie

- `level` bepaalt het HTML-element en dus de structuur voor schermlezers (WCAG 1.3.1 en 2.4.6). Kies het niveau op basis van de structuur, niet op basis van het uiterlijk.
- Gebruik een `Heading` alleen voor een kop met inhoud eronder, niet om tekst groot of vet te maken.

## API Referentie

### Heading

Overige attributen van het kopelement worden doorgegeven.

| Prop              | Type                    | Default | Beschrijving                            |
| ----------------- | ----------------------- | ------- | --------------------------------------- |
| `level`           | `1 \| 2 \| 3 \| 4 \| 5` | -       | Niveau van het HTML-element. Verplicht. |
| `appearanceLevel` | `1 \| 2 \| 3 \| 4 \| 5` | `level` | Uiterlijk van de kop.                   |
| `children`        | `ReactNode`             | -       | Tekst van de kop.                       |
