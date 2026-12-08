<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Message List Item (React)

Het `MessageListItem` is één bericht in een Message List: een `<li>` met een link naar het bericht.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/message-list-item-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { MessageListItem } from '@rijkshuisstijl-community/message-list-item-react';
import { MessageList } from '@rijkshuisstijl-community/components-react';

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

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-message-list-item--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/message-list/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/message-list-item-react/no-side-effects`: die variant importeert geen CSS.
