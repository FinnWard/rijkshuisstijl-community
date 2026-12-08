<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Message List Item component

Het `MessageListItem` is één bericht in een [Message List](?path=/docs/rhc-message-list--docs): een `<li>` met een link naar het bericht.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/message-list-item-react`.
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
      withBadge={{ label: 'Ongelezen' }}
    />
  </MessageList>
);
```

## Toegankelijkheid in de implementatie

- Zie de toegankelijkheid bij [Message List](?path=/docs/rhc-message-list--docs).

## API Referentie

### MessageListItem

Overige attributen van `<li>` worden doorgegeven.

| Prop          | Type            | Default | Beschrijving                                                                 |
| ------------- | --------------- | ------- | ---------------------------------------------------------------------------- |
| `label`       | `ReactNode`     | -       | Afzender of onderwerp. Verplicht.                                            |
| `description` | `ReactNode`     | -       | Korte beschrijving van het bericht. Verplicht.                               |
| `href`        | `string`        | -       | Link naar het bericht. Verplicht.                                            |
| `metaData`    | `ReactNode`     | -       | Metadata, zoals de datum.                                                    |
| `withBadge`   | `DotBadgeProps` | -       | Toont een `DotBadge` voor het label, bijvoorbeeld bij een ongelezen bericht. |
