<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Form Field Checkbox Group component

De `FormFieldCheckboxGroup` is een formulierveld met een vraag en een groep `FormFieldCheckboxOption`-componenten, met optioneel een beschrijving, foutmelding en status.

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
import { FormFieldCheckboxGroup, FormFieldCheckboxOption } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <FormFieldCheckboxGroup label="Welke toeslagen ontvang je?">
    <FormFieldCheckboxOption label="Huurtoeslag" name="toeslag" value="huur" />
    <FormFieldCheckboxOption label="Zorgtoeslag" name="toeslag" value="zorg" />
  </FormFieldCheckboxGroup>
);
```

### Vraag met meerdere antwoorden

```tsx
<FormFieldCheckboxGroup label="Hoe wil je bericht krijgen?">
  <FormFieldCheckboxOption label="E-mail" name="contact" value="email" />
  <FormFieldCheckboxOption label="Telefoon" name="contact" value="telefoon" />
  <FormFieldCheckboxOption label="Post" name="contact" value="post" />
</FormFieldCheckboxGroup>
```

### Vraag met beschrijving

```tsx
<FormFieldCheckboxGroup description="Kies alle opties die voor jou gelden." label="Welke toeslagen ontvang je?">
  …
</FormFieldCheckboxGroup>
```

### Vraag met foutmelding

```tsx
<FormFieldCheckboxGroup errorMessage="Kies ten minste één toeslag." invalid label="Welke toeslagen ontvang je?">
  <FormFieldCheckboxOption invalid label="Huurtoeslag" name="toeslag" value="huur" />
  <FormFieldCheckboxOption invalid label="Zorgtoeslag" name="toeslag" value="zorg" />
</FormFieldCheckboxGroup>
```

### Vraag met status

```tsx
<FormFieldCheckboxGroup label="Welke toeslagen ontvang je?" status="2 toeslagen gekozen">
  …
</FormFieldCheckboxGroup>
```

## Toegankelijkheid in de implementatie

- De `FormFieldCheckboxGroup` koppelt de beschrijving, de foutmelding en de status met `aria-describedby` aan de groep.
- Heeft de groep meer dan één optie, dan krijgt hij `role="group"`. Het `label` is een `<label>` en geen `<legend>`, en wordt nu niet als naam aan de groep gekoppeld. Zet de groep daarom in een [Fieldset](?path=/docs/rhc-fieldset--docs) met de vraag als legend als de vraag voor schermlezers belangrijk is (WCAG 1.3.1 en 3.3.2).
- Zet bij een foutmelding ook `invalid`, anders wordt de foutmelding niet getoond (WCAG 3.3.1).
- Bekende beperking: `FormField` geeft geen overige HTML-attributen door, en de beschrijving krijgt nog geen `id`. Daardoor verwijst `aria-describedby` nu alleen betrouwbaar naar de foutmelding en de status.

## API Referentie

### FormFieldCheckboxGroup

| Prop           | Type        | Default | Beschrijving                                 |
| -------------- | ----------- | ------- | -------------------------------------------- |
| `label`        | `ReactNode` | -       | De vraag.                                    |
| `description`  | `ReactNode` | -       | Uitleg bij de vraag.                         |
| `errorMessage` | `string`    | -       | Foutmelding; alleen zichtbaar met `invalid`. |
| `invalid`      | `boolean`   | `false` | De groep is ongeldig.                        |
| `status`       | `string`    | -       | Statusmelding onder de groep.                |
| `children`     | `ReactNode` | -       | De `FormFieldCheckboxOption`-componenten.    |
