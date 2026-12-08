<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Column Layout component

De `ColumnLayout` verdeelt de inhoud over meerdere kolommen, afhankelijk van de beschikbare ruimte.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/column-layout-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { ColumnLayout, Paragraph } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <ColumnLayout>
    <Paragraph>Eerste blok tekst.</Paragraph>
    <Paragraph>Tweede blok tekst.</Paragraph>
  </ColumnLayout>
);
```

### Blokken in kolommen

Met `rule` komt er een lijn tussen de kolommen.

```tsx
import { ColumnLayout, Heading, LinkList, LinkListLink } from '@rijkshuisstijl-community/components-react';

export const Kolommen = () => (
  <ColumnLayout rule>
    <section>
      <Heading level={2}>Toeslagen</Heading>
      <LinkList>
        <LinkListLink href="/huurtoeslag/">Huurtoeslag</LinkListLink>
      </LinkList>
    </section>
    <section>
      <Heading level={2}>Belastingen</Heading>
      <LinkList>
        <LinkListLink href="/inkomstenbelasting/">Inkomstenbelasting</LinkListLink>
      </LinkList>
    </section>
  </ColumnLayout>
);
```

## Toegankelijkheid in de implementatie

- De volgorde in de code is de leesvolgorde. Kolommen worden van boven naar beneden en daarna naar rechts gevuld; controleer of de inhoud in die volgorde logisch is (WCAG 1.3.2).
- Bij 400% zoom moeten de kolommen onder elkaar komen te staan zonder horizontaal scrollen (WCAG 1.4.10).

## API Referentie

### ColumnLayout

Overige HTML-attributen van het element worden doorgegeven.

| Prop       | Type        | Default | Beschrijving                      |
| ---------- | ----------- | ------- | --------------------------------- |
| `rule`     | `boolean`   | `false` | Toon een lijn tussen de kolommen. |
| `children` | `ReactNode` | -       | De inhoud.                        |
