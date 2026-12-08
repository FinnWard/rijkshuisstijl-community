<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Drawer component

De `Drawer` is een paneel dat aan de rand van het scherm opent. Hij rendert een `<dialog>`, en kan modaal of niet-modaal zijn.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/drawer-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Button, Drawer, Heading, Paragraph } from '@rijkshuisstijl-community/components-react';
import { useState } from 'react';

export const Voorbeeld = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button purpose="secondary" onClick={() => setOpen(true)}>
        Filters
      </Button>
      <Drawer aria-labelledby="drawer-kop" open={open}>
        <Heading id="drawer-kop" level={2}>
          Filters
        </Heading>
        <Paragraph>…</Paragraph>
        <Button purpose="subtle" onClick={() => setOpen(false)}>
          Sluiten
        </Button>
      </Drawer>
    </>
  );
};
```

### Paneel aan de zijkant

Standaard opent de drawer aan de start van de regel (`inline-start`, links bij Nederlandse tekst). Met `inline-end` opent hij aan de andere kant.

```tsx
<Drawer align="inline-end" aria-labelledby="drawer-kop" open={open}>
  …
</Drawer>
```

### Paneel aan de boven- of onderkant

```tsx
<Drawer align="block-end" aria-labelledby="drawer-kop" open={open}>
  …
</Drawer>
```

### Paneel met veel inhoud

Gebruik `modal` als de rest van de pagina niet te gebruiken is zolang de drawer open is. De browser houdt de focus dan in de drawer en sluit hem met `Escape`.

```tsx
<Drawer align="inline-end" aria-labelledby="drawer-kop" modal open={open}>
  …
</Drawer>
```

## Toegankelijkheid in de implementatie

- Geef de drawer een naam met `aria-labelledby` naar de kop erin (WCAG 4.1.2).
- Zet de focus bij openen in de drawer, en bij sluiten terug op de button die hem opende (WCAG 2.4.3).
- Zorg voor een zichtbare button om te sluiten. Bij een modale drawer sluit ook `Escape`; houd je `open` in state bij, luister dan naar het `close`-event van de dialog.
- Bij een niet-modale drawer blijft de rest van de pagina bereikbaar met het toetsenbord.

## API Referentie

### Drawer

Overige attributen van `<dialog>` worden doorgegeven.

| Prop       | Type                                                             | Default          | Beschrijving                              |
| ---------- | ---------------------------------------------------------------- | ---------------- | ----------------------------------------- |
| `open`     | `boolean`                                                        | `false`          | De drawer is open.                        |
| `modal`    | `boolean`                                                        | `false`          | Open de drawer als modale dialog.         |
| `align`    | `'inline-start' \| 'inline-end' \| 'block-start' \| 'block-end'` | `'inline-start'` | Kant van het scherm waar de drawer opent. |
| `children` | `ReactNode`                                                      | -                | Inhoud van de drawer.                     |
