<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Message List component

De `MessageList` is een lijst (`<ul>`) met berichten. Elk `MessageListItem` is een link naar een bericht, met een afzender, beschrijving en datum.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/message-list-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { MessageList, MessageListItem } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <MessageList>
    <MessageListItem
      description="Uw pensioenoverzicht"
      href="/berichten/1/"
      label="Pensioenfonds"
      metaData="1 mei 2024"
    />
    <MessageListItem description="Herinnering APK" href="/berichten/2/" label="RDW" metaData="4 april 2024" />
  </MessageList>
);
```

### Lijst met berichten

Zet de lijst onder een kop, zodat duidelijk is welke berichten het zijn.

```tsx
<>
  <Heading level={2}>Berichten</Heading>
  <MessageList aria-label="Berichten">
    {berichten.map((bericht) => (
      <MessageListItem
        description={bericht.onderwerp}
        href={bericht.url}
        key={bericht.id}
        label={bericht.afzender}
        metaData={bericht.datum}
      />
    ))}
  </MessageList>
</>
```

### Ongelezen berichten

Geef `withBadge` een label voor schermlezers. Met `role: 'none'` voorkom je dat elke badge een live region is.

```tsx
<MessageListItem
  description="Uw pensioenoverzicht"
  href="/berichten/1/"
  label="Pensioenfonds"
  metaData="1 mei 2024"
  withBadge={{ label: 'Ongelezen', role: 'none' }}
/>
```

### Berichten in een smalle ruimte

De lijst past zich aan de breedte van de container aan. Lange afzenders lopen door op een volgende regel.

```tsx
<div style={{ maxInlineSize: '20rem' }}>
  <MessageList>…</MessageList>
</div>
```

## Toegankelijkheid in de implementatie

- De lijst is een `<ul>`, elk bericht een `<li>` met één link. Schermlezers lezen het aantal berichten voor (WCAG 1.3.1).
- De hele inhoud van het bericht is de linktekst. Houd `label` en `description` daarom kort (WCAG 2.4.4).
- Ongelezen mag niet alleen uit de stip blijken: geef de badge een `label` (WCAG 1.4.1).
- De pijl aan het einde is decoratief.

## API Referentie

### MessageList

Overige attributen van `<ul>` worden doorgegeven.

| Prop       | Type        | Default | Beschrijving                      |
| ---------- | ----------- | ------- | --------------------------------- |
| `children` | `ReactNode` | -       | De `MessageListItem`-componenten. |

### MessageListItem

Overige attributen van `<li>` worden doorgegeven.

| Prop          | Type            | Default | Beschrijving                                                                 |
| ------------- | --------------- | ------- | ---------------------------------------------------------------------------- |
| `label`       | `ReactNode`     | -       | Afzender of onderwerp. Verplicht.                                            |
| `description` | `ReactNode`     | -       | Korte beschrijving van het bericht. Verplicht.                               |
| `href`        | `string`        | -       | Link naar het bericht. Verplicht.                                            |
| `metaData`    | `ReactNode`     | -       | Metadata, zoals de datum.                                                    |
| `withBadge`   | `DotBadgeProps` | -       | Toont een `DotBadge` voor het label, bijvoorbeeld bij een ongelezen bericht. |
