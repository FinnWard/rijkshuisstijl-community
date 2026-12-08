<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Dot Badge component

De `DotBadge` is een kleine stip die aangeeft dat er iets nieuws is. De tekst in `label` is alleen zichtbaar voor schermlezers.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/dot-badge-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { DotBadge } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => <DotBadge label="Nieuw bericht" />;
```

### Stip bij een link of icoon

Zet de stip in de link, zodat het label onderdeel wordt van de linktekst. Zet `role` dan op `none`, zodat de stip geen live region is.

```tsx
import { DotBadge, Icon, Link } from '@rijkshuisstijl-community/components-react';

export const BijLink = () => (
  <Link href="/inbox/">
    <Icon icon="inbox" /> Berichtenbox <DotBadge label="(nieuwe berichten)" role="none" />
  </Link>
);
```

### Stip bij een bericht

In een [Message List](?path=/docs/rhc-message-list--docs) geef je de badge mee via `withBadge`.

```tsx
<MessageListItem
  description="Uw pensioenoverzicht"
  href="/berichten/1/"
  label="Pensioenfonds"
  withBadge={{ label: 'Ongelezen' }}
/>
```

## Toegankelijkheid in de implementatie

- Standaard heeft de badge `role="status"`: een live region. Een wijziging van het label wordt dan voorgelezen (WCAG 4.1.3). Staat de badge al bij het laden op de pagina, of maakt hij deel uit van een link, overweeg dan een andere `role`.
- Het label is verplicht, omdat de stip zelf geen betekenis heeft voor schermlezers (WCAG 1.1.1). De betekenis mag ook niet alleen uit de kleur blijken (WCAG 1.4.1).

## API Referentie

### DotBadge

Overige attributen van `<span>` worden doorgegeven.

| Prop       | Type        | Default    | Beschrijving                        |
| ---------- | ----------- | ---------- | ----------------------------------- |
| `label`    | `ReactNode` | -          | Visueel verborgen tekst. Verplicht. |
| `role`     | `AriaRole`  | `'status'` | ARIA-rol van de badge.              |
| `children` | `ReactNode` | -          | Extra inhoud na de stip.            |
