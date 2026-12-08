<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Checkbox Group component

De `CheckboxGroup` is een container die een aantal `FormFieldCheckboxOption`-componenten onder elkaar zet. Gebruik hem binnen een [Form Field Checkbox Group](?path=/docs/rhc-form-field-checkbox-group--docs) of [Fieldset](?path=/docs/rhc-fieldset--docs), zodat de groep een vraag als naam heeft.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/checkbox-group-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { CheckboxGroup, FormFieldCheckboxOption } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <CheckboxGroup>
    <FormFieldCheckboxOption label="E-mail" name="contact" value="email" />
    <FormFieldCheckboxOption label="Telefoon" name="contact" value="telefoon" />
  </CheckboxGroup>
);
```

### Groep checkboxen

Geef de groep een vraag met een `Fieldset` en `FieldsetLegend`.

```tsx
import {
  CheckboxGroup,
  Fieldset,
  FieldsetLegend,
  FormFieldCheckboxOption,
} from '@rijkshuisstijl-community/components-react';

export const GroepMetVraag = () => (
  <Fieldset>
    <FieldsetLegend>Hoe wil je bericht krijgen?</FieldsetLegend>
    <CheckboxGroup>
      <FormFieldCheckboxOption label="E-mail" name="contact" value="email" />
      <FormFieldCheckboxOption label="Telefoon" name="contact" value="telefoon" />
      <FormFieldCheckboxOption label="Post" name="contact" value="post" />
    </CheckboxGroup>
  </Fieldset>
);
```

## Toegankelijkheid in de implementatie

- De `CheckboxGroup` heeft geen eigen rol of naam. Zet hem in een `fieldset` met een `legend`, zodat schermlezers de vraag bij elke checkbox voorlezen (WCAG 1.3.1 en 3.3.2).
- Gebruik als directe children alleen `FormFieldCheckboxOption`, met een `label`.

## API Referentie

### CheckboxGroup

Overige HTML-attributen van het element worden doorgegeven.

| Prop       | Type        | Default | Beschrijving                              |
| ---------- | ----------- | ------- | ----------------------------------------- |
| `children` | `ReactNode` | -       | De `FormFieldCheckboxOption`-componenten. |
