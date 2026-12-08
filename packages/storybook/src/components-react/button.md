<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Button component

De `Button` is gebaseerd op de Button candidate van NL Design System (`nl-button`) en rendert een `<button>`. Kies de variant met `purpose`.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/button-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Button } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Button purpose="primary" type="submit">
    Versturen
  </Button>
);
```

### Primaire actie

```tsx
<Button purpose="primary">Volgende stap</Button>
```

### Secundaire actie

```tsx
<Button purpose="secondary">Opslaan en later verder</Button>
```

### Subtiele actie

```tsx
<Button purpose="subtle">Wijzigen</Button>
```

### Button met icoon

Gebruik `iconStart` of `iconEnd` voor een icoon naast de tekst. Voor een button met alleen een icoon gebruik je `IconButton`; het `label` blijft beschikbaar voor hulptechnologie.

```tsx
import { Button, Icon, IconButton } from '@rijkshuisstijl-community/components-react';

export const MetIcoon = () => (
  <>
    <Button iconStart={<Icon icon="downloaden" />} purpose="secondary">
      Download PDF
    </Button>
    <IconButton icon="kruis" label="Sluiten" />
  </>
);
```

### Groep met acties

```tsx
import { ActionGroup, Button } from '@rijkshuisstijl-community/components-react';

export const GroepMetActies = () => (
  <ActionGroup>
    <Button purpose="primary">Versturen</Button>
    <Button purpose="secondary">Vorige stap</Button>
  </ActionGroup>
);
```

## Toegankelijkheid in de implementatie

- `disabled` zet `aria-disabled="true"`: de button blijft focusbaar, zodat toetsenbord- en schermlezergebruikers hem kunnen vinden. Wil je toch het HTML-attribuut `disabled`, gebruik dan `htmlDisabled`.
- Geef een button die een formulier verstuurt `type="submit"`, en andere buttons `type="button"`.
- Gebruik `busy` tijdens het laden, zodat hulptechnologie weet dat de actie bezig is.
- Een `IconButton` heeft altijd een `label` nodig (WCAG 1.1.1 en 4.1.2).
- Gebruik een `Button` voor acties en een `Link` voor navigatie. Ziet een link eruit als een button, dan blijft het een `<a>`.

## API Referentie

### Button

Overige attributen van `<button>` worden doorgegeven.

| Prop           | Type                                                                      | Default | Beschrijving                                                |
| -------------- | ------------------------------------------------------------------------- | ------- | ----------------------------------------------------------- |
| `purpose`      | `'primary' \| 'secondary' \| 'subtle'`                                    | -       | Variant van de button.                                      |
| `hint`         | `'positive' \| 'negative'`                                                | -       | Extra betekenis bij de variant; alleen samen met `purpose`. |
| `label`        | `ReactNode`                                                               | -       | Tekst van de button, als alternatief voor `children`.       |
| `iconStart`    | `ReactNode`                                                               | -       | Icoon voor de tekst.                                        |
| `iconEnd`      | `ReactNode`                                                               | -       | Icoon na de tekst.                                          |
| `iconOnly`     | `boolean`                                                                 | `false` | Toon alleen het icoon; de tekst blijft toegankelijk.        |
| `disabled`     | `boolean`                                                                 | `false` | Zet `aria-disabled`; de button blijft focusbaar.            |
| `htmlDisabled` | `boolean`                                                                 | `false` | Zet het HTML-attribuut `disabled`.                          |
| `busy`         | `boolean`                                                                 | `false` | De actie is bezig.                                          |
| `toggle`       | `boolean`                                                                 | `false` | Maakt er een toggle button van; gebruik met `pressed`.      |
| `pressed`      | `boolean`                                                                 | -       | Staat van een toggle button.                                |
| `appearance`   | `'primary-action-button' \| 'secondary-action-button' \| 'subtle-button'` | -       | Verouderd: gebruik `purpose`.                               |

### IconButton

Accepteert de props van `Button`, behalve `children`.

| Prop    | Type        | Default | Beschrijving                                  |
| ------- | ----------- | ------- | --------------------------------------------- |
| `icon`  | `RHCIconID` | -       | Icoon uit de iconenset.                       |
| `label` | `ReactNode` | -       | Toegankelijke naam. Verplicht in de praktijk. |
