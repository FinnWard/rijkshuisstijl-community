<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Alert component

De `Alert` toont een kort bericht over de huidige taak van de gebruiker, met een icoon en kleur die passen bij het `type`.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/alert-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Alert, Heading, Paragraph } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Alert type="info">
    <Heading appearanceLevel={5} level={2}>
      Let op
    </Heading>
    <Paragraph>Je aanvraag is nog niet verstuurd.</Paragraph>
  </Alert>
);
```

### Informatief

```tsx
<Alert type="info">
  <Paragraph>Vanaf 1 januari gelden nieuwe regels voor de huurtoeslag.</Paragraph>
</Alert>
```

### Positief

```tsx
<Alert type="ok">
  <Heading appearanceLevel={5} level={2}>
    Gelukt
  </Heading>
  <Paragraph>Je aanvraag is ontvangen. Je krijgt binnen 2 weken bericht.</Paragraph>
</Alert>
```

### Waarschuwing

```tsx
<Alert type="warning">
  <Paragraph>Je sessie verloopt over 5 minuten. Sla je gegevens op.</Paragraph>
</Alert>
```

### Negatief

Toon een foutmelding na het verzenden van een formulier bovenaan het formulier, en verplaats de focus ernaartoe.

```tsx
import { useEffect, useRef } from 'react';

export const Foutmelding = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);

  return (
    <Alert ref={ref} role="alert" tabIndex={-1} type="error">
      <Heading appearanceLevel={5} level={2}>
        Er ging iets mis
      </Heading>
      <Paragraph>Controleer de velden met een foutmelding.</Paragraph>
    </Alert>
  );
};
```

## Toegankelijkheid in de implementatie

- Het icoon is decoratief: de betekenis moet ook uit de tekst blijken, niet alleen uit kleur of icoon (WCAG 1.4.1).
- Gebruik `role="alert"` alleen voor een melding die direct moet worden voorgelezen, zoals een foutmelding die verschijnt na een actie. Voor een melding die later verschijnt maar niet dringend is, gebruik je `role="status"`. Een alert die al bij het laden van de pagina staat, heeft geen rol nodig.
- Voeg de alert met `role` pas toe aan de DOM als de melding moet verschijnen. Een live region die al met inhoud in de pagina staat, wordt niet opnieuw voorgelezen (WCAG 4.1.3).
- Zet geen buttons, formuliervelden of tabellen in een alert.

## API Referentie

### Alert

Overige HTML-attributen van het element worden doorgegeven.

| Prop       | Type                                     | Default | Beschrijving                                                     |
| ---------- | ---------------------------------------- | ------- | ---------------------------------------------------------------- |
| `type`     | `'info' \| 'ok' \| 'warning' \| 'error'` | -       | Soort melding. Bepaalt de kleur en het standaardicoon.           |
| `icon`     | `RHCIconID`                              | -       | Ander icoon uit de iconenset in plaats van het standaardicoon.   |
| `role`     | `'status' \| 'alert'`                    | -       | ARIA live region-rol.                                            |
| `children` | `ReactNode`                              | -       | Inhoud van de melding, meestal een `Heading` en een `Paragraph`. |
