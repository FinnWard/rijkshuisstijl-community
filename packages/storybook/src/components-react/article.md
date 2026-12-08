<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Article component

De `Article` rendert een `<article>`-element en beperkt de breedte van de inhoud tot een prettige regellengte.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/article-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Article, Heading, Paragraph } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Article>
    <Heading level={1}>Nieuwe regels voor huurtoeslag</Heading>
    <Paragraph>Vanaf 1 januari veranderen de regels voor de huurtoeslag.</Paragraph>
  </Article>
);
```

### Artikel met koppen en alinea's

```tsx
<Article>
  <Heading level={1}>Nieuwe regels voor huurtoeslag</Heading>
  <Paragraph purpose="lead">Vanaf 1 januari veranderen de regels voor de huurtoeslag.</Paragraph>
  <Heading level={2}>Wat verandert er?</Heading>
  <Paragraph>De inkomensgrens gaat omhoog.</Paragraph>
  <Heading level={2}>Wat moet je doen?</Heading>
  <Paragraph>Controleer je gegevens in Mijn toeslagen.</Paragraph>
</Article>
```

## Toegankelijkheid in de implementatie

- `<article>` is een landmark-achtig element voor zelfstandige inhoud. Geef het een kop, zodat schermlezergebruikers het artikel kunnen herkennen (WCAG 1.3.1).
- Gebruik `Article` niet alleen om de breedte te beperken als de inhoud geen zelfstandig artikel is; gebruik dan een `div` met de class `utrecht-article` of een layoutcomponent.

## API Referentie

### Article

Overige HTML-attributen van het element worden doorgegeven.

| Prop       | Type        | Default | Beschrijving            |
| ---------- | ----------- | ------- | ----------------------- |
| `children` | `ReactNode` | -       | Inhoud van het artikel. |
