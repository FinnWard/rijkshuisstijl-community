<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Link Button component

De `LinkButton` is een `<button>` die eruitziet als een link. Gebruik hem voor een actie die minder prominent moet zijn dan een gewone [Button](?path=/docs/rhc-button--docs), zoals een paneel openen of een taal kiezen.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/link-button-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { LinkButton } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => <LinkButton onClick={() => setOpen(true)}>Toon meer informatie</LinkButton>;
```

### Link button met icoon

```tsx
<LinkButton onClick={print}>
  <Icon aria-hidden icon="printer" /> Pagina afdrukken
</LinkButton>
```

### Toggle

Met `pressed` wordt het een toggle button (`aria-pressed`).

```tsx
<LinkButton pressed={uitgeklapt} onClick={() => setUitgeklapt(!uitgeklapt)}>
  Toon alle onderwerpen
</LinkButton>
```

## Toegankelijkheid in de implementatie

- Het is een button: de gebruiker verwacht een actie op dezelfde pagina, geen navigatie. Gebruik voor navigatie een `Link` (WCAG 4.1.2).
- Toetsenbord: `Enter` en `Spatie` activeren de button.
- Gebruik `inline` alleen voor een link button in lopende tekst.

## API Referentie

### LinkButton

Overige attributen van `<button>` worden doorgegeven.

| Prop       | Type        | Default | Beschrijving                                     |
| ---------- | ----------- | ------- | ------------------------------------------------ |
| `inline`   | `boolean`   | `false` | De button staat in lopende tekst.                |
| `pressed`  | `boolean`   | -       | Staat van een toggle button; zet `aria-pressed`. |
| `disabled` | `boolean`   | `false` | Uitgeschakeld.                                   |
| `children` | `ReactNode` | -       | Tekst van de button.                             |
