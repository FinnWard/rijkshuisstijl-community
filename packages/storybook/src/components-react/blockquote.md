<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Blockquote component

De `Blockquote` rendert een `<blockquote>` voor een citaat, met een optionele bronvermelding.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/blockquote-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Blockquote, Paragraph } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Blockquote>
    <Paragraph>Iedereen moet de website van de overheid kunnen gebruiken.</Paragraph>
  </Blockquote>
);
```

### Citaat

```tsx
<Blockquote>
  <Paragraph>Iedereen moet de website van de overheid kunnen gebruiken.</Paragraph>
</Blockquote>
```

### Citaat met bronvermelding

Zet de bron in `attribution`. Is het citaat in een andere taal dan de pagina, geef dan het `lang`-attribuut mee.

```tsx
<Blockquote attribution="Minister van Binnenlandse Zaken" lang="nl">
  <Paragraph>Iedereen moet de website van de overheid kunnen gebruiken.</Paragraph>
</Blockquote>
```

## Toegankelijkheid in de implementatie

- Gebruik `Blockquote` alleen voor echte citaten, niet om tekst te laten inspringen of op te laten vallen (WCAG 1.3.1).
- Geef `lang` mee als het citaat in een andere taal is dan de pagina (WCAG 3.1.2).

## API Referentie

### Blockquote

Overige attributen van `<blockquote>`, zoals `cite`, worden doorgegeven.

| Prop          | Type        | Default | Beschrijving                     |
| ------------- | ----------- | ------- | -------------------------------- |
| `attribution` | `ReactNode` | -       | Bronvermelding onder het citaat. |
| `children`    | `ReactNode` | -       | Het citaat.                      |
