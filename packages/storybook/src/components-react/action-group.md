<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Action Group component

De `ActionGroup` zet een aantal buttons of links die bij elkaar horen in een rij of kolom, met de juiste ruimte ertussen.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/action-group-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { ActionGroup, Button } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <ActionGroup>
    <Button purpose="primary">Volgende stap</Button>
    <Button purpose="secondary">Opslaan en later verder</Button>
  </ActionGroup>
);
```

### Acties naast elkaar

Dit is de standaard (`direction="row"`). Zet de primaire actie als eerste.

```tsx
<ActionGroup direction="row">
  <Button purpose="primary">Versturen</Button>
  <Button purpose="subtle">Annuleren</Button>
</ActionGroup>
```

### Acties onder elkaar

```tsx
<ActionGroup direction="column">
  <Button purpose="primary">Versturen</Button>
  <Button purpose="secondary">Vorige stap</Button>
</ActionGroup>
```

### Acties onder elkaar over de volle breedte

Met `column-stretch` nemen de acties de volle breedte in. Gebruik dit bijvoorbeeld op kleine schermen.

```tsx
<ActionGroup direction="column-stretch">
  <Button purpose="primary">Versturen</Button>
  <Button purpose="secondary">Vorige stap</Button>
</ActionGroup>
```

## Anatomie

| Element   | Class                                                                  |
| --------- | ---------------------------------------------------------------------- |
| Container | `utrecht-button-group`                                                 |
| Richting  | `utrecht-button-group--column`, `utrecht-button-group--column-stretch` |

## Toegankelijkheid in de implementatie

- De `ActionGroup` heeft geen eigen rol: de buttons en links erin blijven gewone buttons en links. Voeg alleen `role="group"` met een `aria-label` toe als de groep een naam nodig heeft om begrijpelijk te zijn.
- De volgorde in de code is de volgorde voor toetsenbord en schermlezer. Verander de volgorde niet alleen met CSS (WCAG 1.3.2 en 2.4.3).
- Zet alleen interactieve elementen in de groep, zoals `Button`, `LinkButton` of `Link`, en geen losse tekst of `div`-elementen.

## API Referentie

### ActionGroup

Overige HTML-attributen van het element worden doorgegeven.

| Prop        | Type                                    | Default | Beschrijving            |
| ----------- | --------------------------------------- | ------- | ----------------------- |
| `direction` | `'row' \| 'column' \| 'column-stretch'` | `'row'` | Richting van de acties. |
| `children`  | `ReactNode`                             | -       | De buttons of links.    |
