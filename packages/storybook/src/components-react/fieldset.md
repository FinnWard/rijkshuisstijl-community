<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Fieldset component

De `Fieldset` groepeert formuliervelden die bij elkaar horen in een `<fieldset>` met een `<legend>`.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/fieldset-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Fieldset, FormFieldTextInput } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Fieldset legend="Je adres">
    <FormFieldTextInput autoComplete="postal-code" label="Postcode" name="postcode" />
    <FormFieldTextInput label="Huisnummer" name="huisnummer" />
  </Fieldset>
);
```

### Groep met legend

De legend kan ook een kop bevatten. Zet `section` voor een fieldset die een hele sectie van een formulier vormt.

```tsx
import { Fieldset, FieldsetLegend, Heading } from '@rijkshuisstijl-community/components-react';

export const MetKop = () => (
  <Fieldset section>
    <FieldsetLegend>
      <Heading level={2}>Je adres</Heading>
    </FieldsetLegend>
    …
  </Fieldset>
);
```

### Uitgeschakelde groep

`disabled` geeft de legend de uitgeschakelde stijl. Zet `disabled` ook op de velden zelf.

```tsx
<Fieldset disabled legend="Gegevens partner">
  <FormFieldTextInput disabled label="Naam partner" name="partner" />
</Fieldset>
```

### Ongeldige groep

Zet `invalid` als de groep als geheel niet goed is ingevuld, en toon een foutmelding in de groep.

```tsx
import {
  Fieldset,
  FormFieldErrorMessage,
  FormFieldRadio,
  RadioGroup,
} from '@rijkshuisstijl-community/components-react';

export const Ongeldig = () => (
  <Fieldset aria-describedby="woonsituatie-fout" invalid legend="Wat is je woonsituatie?" role="radiogroup">
    <FormFieldErrorMessage id="woonsituatie-fout">Kies je woonsituatie.</FormFieldErrorMessage>
    <RadioGroup>
      <FormFieldRadio label="Huurwoning" name="woonsituatie" value="huur" />
      <FormFieldRadio label="Koopwoning" name="woonsituatie" value="koop" />
    </RadioGroup>
  </Fieldset>
);
```

## Toegankelijkheid in de implementatie

- Een `<fieldset>` heeft standaard `role="group"`; zet dat niet zelf. Voor een groep radio buttons kun je `role="radiogroup"` gebruiken.
- Geef elke fieldset een legend, met `legend` of `FieldsetLegend` (WCAG 1.3.1 en 3.3.2).
- Koppel een foutmelding voor de hele groep met `aria-describedby` (WCAG 3.3.1).
- Let op: `disabled` en `invalid` worden nu niet doorgegeven aan het `<fieldset>`-element, maar veranderen alleen de stijl van de legend. Zet `disabled` daarom ook op de velden, en markeer ongeldige velden zelf.
- Door de standaardstijl van browsers werken `background-color` en `border` slecht op een `<fieldset>`. Zet er een extra `div` omheen als je die nodig hebt.

## API Referentie

### Fieldset

Overige HTML-attributen van het element worden doorgegeven.

| Prop       | Type        | Default | Beschrijving                                       |
| ---------- | ----------- | ------- | -------------------------------------------------- |
| `legend`   | `ReactNode` | -       | Tekst van de legend.                               |
| `legendId` | `string`    | -       | `id` van de legend, om ernaar te verwijzen.        |
| `section`  | `boolean`   | `false` | Fieldset die een sectie van het formulier vormt.   |
| `disabled` | `boolean`   | `false` | Uitgeschakelde stijl van de legend.                |
| `invalid`  | `boolean`   | `false` | Ongeldige stijl van de legend.                     |
| `name`     | `string`    | -       | `name` van de fieldset.                            |
| `form`     | `string`    | -       | `id` van het formulier waar de fieldset bij hoort. |

### FieldsetLegend

Legend als losse component, voor eigen inhoud zoals een kop.
