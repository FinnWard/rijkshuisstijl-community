<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Icon component

De `Icon` is een wrapper om een SVG. Hij geeft elk icoon dezelfde grootte en kleur. Je kiest een icoon uit de [iconenset](?path=/docs/rhc-templates-default-icon-set--docs) met `icon`, of geeft een eigen SVG mee als children.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/icon-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Icon } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => <Icon aria-hidden icon="home" />;
```

### Icoon bij tekst

Een icoon naast tekst is decoratief: verberg het voor schermlezers.

```tsx
import { Icon, Link } from '@rijkshuisstijl-community/components-react';

export const BijTekst = () => (
  <Link href="/brochure.pdf">
    <Icon aria-hidden icon="downloaden" /> Brochure (PDF, 2 MB)
  </Link>
);
```

### Eigen icoon

Geef een SVG of React-component mee als children. Een icoon dat zelf informatie geeft, krijgt een naam.

```tsx
import { Icon } from '@rijkshuisstijl-community/components-react';
import { IconBrandX } from '@tabler/icons-react';

export const EigenIcoon = () => (
  <Icon aria-label="X (voorheen Twitter)" role="img">
    <IconBrandX />
  </Icon>
);
```

### Icoon uit een andere set

Met `registerIconSet` voeg je iconen toe aan de iconenset. Een icoon met hetzelfde id als een bestaand icoon vervangt dat icoon. De [vlaggen](?path=/docs/rhc-templates-flag-icon-set--docs) zijn ook als set beschikbaar.

```tsx
import { flagIconSet, Icon, registerIconSet } from '@rijkshuisstijl-community/components-react';
import { MijnEigenIcoon } from 'mijn-iconen';

registerIconSet(flagIconSet);
registerIconSet({ 'mijn-eigen-icoon': <MijnEigenIcoon /> });

export const AndereSet = () => (
  <>
    <Icon aria-hidden icon="nl-flag" />
    <Icon aria-hidden icon="mijn-eigen-icoon" />
  </>
);
```

## Toegankelijkheid in de implementatie

- De `Icon` en de SVG's in de iconenset hebben geen `aria-hidden`. Zet `aria-hidden` op een decoratief icoon.
- Geeft een icoon zonder tekst informatie, geef het dan `role="img"` en een `aria-label` (WCAG 1.1.1).
- Een icoon in een button of link zonder tekst: geef de button of link de toegankelijke naam, niet het icoon.

## API Referentie

### Icon

Overige attributen van `<span>` worden doorgegeven.

| Prop       | Type        | Default | Beschrijving                                      |
| ---------- | ----------- | ------- | ------------------------------------------------- |
| `icon`     | `string`    | -       | Id van een icoon uit de geregistreerde iconenset. |
| `children` | `ReactNode` | -       | Eigen SVG of icooncomponent.                      |

### registerIconSet

| Prop      | Type                        | Default | Beschrijving                                   |
| --------- | --------------------------- | ------- | ---------------------------------------------- |
| `iconSet` | `Record<string, ReactNode>` | -       | Iconen die aan de iconenset worden toegevoegd. |
