<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Accordion component

De `AccordionProvider` rendert een groep inklapbare secties op basis van een array met data. Elke sectie heeft een button in een kop die het bijbehorende paneel opent en sluit.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/accordion-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { AccordionProvider } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <AccordionProvider
    sections={[
      { label: 'Wat is de Rijkshuisstijl?', body: 'De huisstijl van de Rijksoverheid.' },
      { label: 'Wie mag de componenten gebruiken?', body: 'Iedereen: de code is open source.' },
    ]}
  />
);
```

### Veelgestelde vragen

Geef de accordion een kop met `heading` en kies met `headingLevel` het kopniveau dat in de koppenstructuur van de pagina past. De labels van de secties krijgen automatisch het niveau daaronder.

```tsx
import { AccordionProvider, Paragraph } from '@rijkshuisstijl-community/components-react';

export const VeelgesteldeVragen = () => (
  <AccordionProvider
    heading="Veelgestelde vragen"
    headingLevel={2}
    sections={[
      {
        label: 'Hoe vraag ik huurtoeslag aan?',
        body: <Paragraph>Log in met DigiD en vul het aanvraagformulier in.</Paragraph>,
      },
      {
        label: 'Wanneer krijg ik bericht?',
        body: <Paragraph>Binnen 8 weken na je aanvraag.</Paragraph>,
      },
    ]}
  />
);
```

### Accordion met meerdere secties

Zet `expanded` op een sectie die bij het laden open moet staan, en `disabled` op een sectie die (tijdelijk) niet te openen is. Met `icon` geef je alle secties hetzelfde icoon.

```tsx
import { AccordionProvider, Icon } from '@rijkshuisstijl-community/components-react';

export const MeerdereSecties = () => (
  <AccordionProvider
    icon={<Icon icon="chevron-down" />}
    sections={[
      { label: 'Stap 1: Persoonsgegevens', body: '…', expanded: true },
      { label: 'Stap 2: Inkomen', body: '…' },
      { label: 'Stap 3: Controleren', body: '…', disabled: true },
    ]}
  />
);
```

## Toegankelijkheid in de implementatie

- Elke sectie rendert een `<button>` met `aria-expanded` en `aria-controls`, binnen een kop. Het paneel heeft `aria-labelledby` naar de button.
- Toetsenbord: `Tab` gaat naar de volgende button, `Enter` of `Spatie` opent en sluit een sectie, en met `↑`, `↓`, `Home` en `End` ga je naar de vorige, volgende, eerste of laatste sectie.
- Kies `headingLevel` zo dat de koppen aansluiten op de koppenstructuur van de pagina (WCAG 1.3.1).
- Zet geen inhoud in een gesloten paneel die de gebruiker nodig heeft om de taak af te ronden, zoals een verplichte uitleg bij een formulierveld.

## API Referentie

### AccordionProvider

| Prop           | Type                      | Default | Beschrijving                                                           |
| -------------- | ------------------------- | ------- | ---------------------------------------------------------------------- |
| `sections`     | `AccordionSectionProps[]` | -       | De secties van de accordion. Verplicht.                                |
| `heading`      | `string`                  | -       | Kop boven de accordion.                                                |
| `headingLevel` | `number`                  | -       | Kopniveau van `heading`; de sectielabels krijgen het niveau daaronder. |
| `icon`         | `ReactNode`               | -       | Icoon dat in elke sectie-button wordt getoond.                         |

### AccordionSectionProps

De objecten in `sections`.

| Prop           | Type        | Default | Beschrijving                                                          |
| -------------- | ----------- | ------- | --------------------------------------------------------------------- |
| `label`        | `string`    | -       | Tekst van de button. Verplicht.                                       |
| `body`         | `ReactNode` | -       | Inhoud van het paneel.                                                |
| `expanded`     | `boolean`   | `false` | Sectie staat bij het laden open.                                      |
| `disabled`     | `boolean`   | `false` | Sectie kan niet worden geopend.                                       |
| `headingLevel` | `number`    | -       | Kopniveau van deze sectie, als je het niveau per sectie wilt bepalen. |
| `icon`         | `ReactNode` | -       | Icoon voor alleen deze sectie.                                        |
