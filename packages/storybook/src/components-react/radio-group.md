<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Radio Group component

De `RadioGroup` is een `<div>` om een groep `Radio`-knoppen met hun labels. Bij meer dan één kind krijgt de div `role="group"`. Voor een volledige vraag met label, beschrijving en foutmelding gebruik je [Form Field Radio Group](?path=/docs/rhc-form-field-radio-group--docs).

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/radio-group-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

Geef de groep een naam met `aria-labelledby` of `aria-label`, en geef alle `Radio`-knoppen dezelfde `name`.

```tsx
import { Paragraph, Radio, RadioGroup } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <>
    <Paragraph id="vraag-contact">Hoe wilt u contact?</Paragraph>
    <RadioGroup aria-labelledby="vraag-contact">
      <div>
        <Radio id="contact-email" name="contact" value="email" />
        <label htmlFor="contact-email">E-mail</label>
      </div>
      <div>
        <Radio id="contact-telefoon" name="contact" value="telefoon" />
        <label htmlFor="contact-telefoon">Telefoon</label>
      </div>
    </RadioGroup>
  </>
);
```

### Groep radio buttons

In een formulier gebruik je meestal een `Fieldset` met een `legend` als naam van de groep. De `legend` is dan de vraag.

```tsx
import { Fieldset, FieldsetLegend, Radio, RadioGroup } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Fieldset>
    <FieldsetLegend>Hoe wilt u contact?</FieldsetLegend>
    <RadioGroup>
      <div>
        <Radio id="contact-email" name="contact" value="email" />
        <label htmlFor="contact-email">E-mail</label>
      </div>
      <div>
        <Radio id="contact-telefoon" name="contact" value="telefoon" />
        <label htmlFor="contact-telefoon">Telefoon</label>
      </div>
    </RadioGroup>
  </Fieldset>
);
```

## Toegankelijkheid in de implementatie

- `role="group"` heeft pas betekenis met een naam. Gebruik `aria-labelledby` of `aria-label`, of zet de groep in een `<fieldset>` met `<legend>` (WCAG 1.3.1 en 4.1.2).
- Alle knoppen in een groep hebben dezelfde `name`. Dan werkt de pijltjestoets-navigatie van de browser en kan maar één optie gekozen zijn (WCAG 2.1.1).
- Elke `Radio` heeft een eigen `<label>` met `htmlFor` (WCAG 1.3.1, 2.5.3 en 3.3.2).

## API Referentie

### RadioGroup

Overige HTML-attributen worden doorgegeven aan de `<div>`.

| Prop        | Type                  | Default | Beschrijving                     |
| ----------- | --------------------- | ------- | -------------------------------- |
| `children`  | `ReactNode`           | -       | De radio buttons met hun labels. |
| `className` | `string`              | -       | Extra CSS-classes.               |
| `ref`       | `Ref<HTMLDivElement>` | -       | Ref naar de `<div>`.             |
