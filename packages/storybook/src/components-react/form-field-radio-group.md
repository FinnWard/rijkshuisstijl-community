<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Form Field Radio Group component

De `FormFieldRadioGroup` is een formulierveld met een vraag en een groep [Form Field Radio](?path=/docs/rhc-form-field-radio--docs)-componenten, met optioneel een beschrijving, foutmelding en status.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/components-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { FormFieldRadio, FormFieldRadioGroup } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <FormFieldRadioGroup label="Wat is je woonsituatie?">
    <FormFieldRadio label="Huurwoning" name="woonsituatie" value="huur" />
    <FormFieldRadio label="Koopwoning" name="woonsituatie" value="koop" />
  </FormFieldRadioGroup>
);
```

### Vraag met één antwoord

Geef alle radio buttons in de groep dezelfde `name`.

```tsx
<FormFieldRadioGroup label="Wat is je woonsituatie?">
  <FormFieldRadio label="Huurwoning" name="woonsituatie" value="huur" />
  <FormFieldRadio label="Koopwoning" name="woonsituatie" value="koop" />
  <FormFieldRadio label="Anders" name="woonsituatie" value="anders" />
</FormFieldRadioGroup>
```

### Vraag met beschrijving

```tsx
<FormFieldRadioGroup description="Kies de situatie op 1 januari." label="Wat is je woonsituatie?">
  …
</FormFieldRadioGroup>
```

### Vraag met foutmelding

```tsx
<FormFieldRadioGroup errorMessage="Kies je woonsituatie." invalid label="Wat is je woonsituatie?">
  <FormFieldRadio invalid label="Huurwoning" name="woonsituatie" value="huur" />
  <FormFieldRadio invalid label="Koopwoning" name="woonsituatie" value="koop" />
</FormFieldRadioGroup>
```

### Vraag met status

```tsx
<FormFieldRadioGroup label="Wat is je woonsituatie?" status="Opgeslagen">
  …
</FormFieldRadioGroup>
```

## Toegankelijkheid in de implementatie

- De `FormFieldRadioGroup` koppelt de beschrijving, de foutmelding en de status met `aria-describedby` aan de groep.
- Heeft de groep meer dan één optie, dan krijgt hij `role="group"`. Het `label` is een `<label>` en geen `<legend>`, en wordt nu niet als naam aan de groep gekoppeld. Zet de groep daarom in een [Fieldset](?path=/docs/rhc-fieldset--docs) met de vraag als legend als de vraag voor schermlezers belangrijk is (WCAG 1.3.1 en 3.3.2).
- Zet bij een foutmelding ook `invalid`, anders wordt de foutmelding niet getoond (WCAG 3.3.1).
- Bekende beperking: `FormField` geeft geen overige HTML-attributen door, en de beschrijving krijgt nog geen `id`. Daardoor verwijst `aria-describedby` nu alleen betrouwbaar naar de foutmelding en de status.

- Toetsenbord: `Tab` gaat naar de gekozen radio button in de groep, de pijltjestoetsen kiezen een andere optie.

## API Referentie

### FormFieldRadioGroup

| Prop           | Type        | Default | Beschrijving                                 |
| -------------- | ----------- | ------- | -------------------------------------------- |
| `label`        | `ReactNode` | -       | De vraag.                                    |
| `description`  | `ReactNode` | -       | Uitleg bij de vraag.                         |
| `errorMessage` | `string`    | -       | Foutmelding; alleen zichtbaar met `invalid`. |
| `invalid`      | `boolean`   | `false` | De groep is ongeldig.                        |
| `status`       | `ReactNode` | -       | Statusmelding onder de groep.                |
| `children`     | `ReactNode` | -       | De `FormFieldRadio`-componenten.             |
