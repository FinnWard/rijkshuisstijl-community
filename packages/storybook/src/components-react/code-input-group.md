<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Code Input Group component

De `CodeInputGroup` toont een aantal losse invoervelden voor een verificatiecode. De focus gaat automatisch naar het volgende veld, `Backspace` gaat terug, en een geplakte code wordt over de velden verdeeld.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/code-input-group-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { CodeInputGroup } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <CodeInputGroup codeLength={6} legend="Verificatiecode" onChange={(code) => console.log(code)} />
);
```

### Verificatiecode met alleen cijfers

Beperk de toegestane tekens met `pattern` (één teken als reguliere expressie) en toon een numeriek toetsenbord met `inputMode`.

```tsx
<CodeInputGroup codeLength={6} inputMode="numeric" legend="Verificatiecode" pattern="[0-9]" />
```

### Code met letters en cijfers

Met `capitalize` worden letters als hoofdletters getoond en teruggegeven.

```tsx
<CodeInputGroup capitalize codeLength={8} legend="Activeringscode" pattern="[a-zA-Z0-9]" />
```

### Code met label en foutmelding

Een foutmelding geef je mee als children; koppel hem aan de velden met `aria-describedby`.

```tsx
import { CodeInputGroup, FormFieldErrorMessage } from '@rijkshuisstijl-community/components-react';

export const MetFoutmelding = () => (
  <CodeInputGroup
    aria-describedby="code-fout"
    codeLength={6}
    invalid
    label="Vul de code uit de sms in"
    legend="Verificatiecode"
    pattern="[0-9]"
  >
    <FormFieldErrorMessage id="code-fout">
      De code is niet juist. Controleer de code en probeer het opnieuw.
    </FormFieldErrorMessage>
  </CodeInputGroup>
);
```

## Anatomie

| Element | Class                                                             |
| ------- | ----------------------------------------------------------------- |
| Groep   | `utrecht-form-fieldset` met `rhc-code-input-group`                |
| Label   | `rhc-code-input-group__label`                                     |
| Veld    | `rhc-code-input` (`rhc-code-input--capitalized` met `capitalize`) |

## Toegankelijkheid in de implementatie

- De groep staat in een `fieldset`; `legend` wordt de naam van de groep. Elk veld krijgt een `aria-label` als `1/6`, `2/6` enzovoort.
- Het eerste veld heeft `autocomplete="one-time-code"`, zodat browsers en telefoons een sms-code kunnen invullen (WCAG 1.3.5).
- Het eerste veld accepteert de hele code (`maxLength` is `codeLength`), zodat plakken werkt.
- Let op: alle velden krijgen nu hetzelfde `id`. Een `label` is daardoor alleen aan het eerste veld gekoppeld.
- Gebruik `invalid` samen met een foutmelding in tekst (WCAG 3.3.1).

## API Referentie

### CodeInputGroup

Overige props worden doorgegeven aan elk invoerveld.

| Prop         | Type                     | Default         | Beschrijving                                          |
| ------------ | ------------------------ | --------------- | ----------------------------------------------------- |
| `codeLength` | `number`                 | -               | Aantal tekens en dus het aantal velden. Verplicht.    |
| `pattern`    | `string`                 | `'[a-zA-Z0-9]'` | Reguliere expressie voor één toegestaan teken.        |
| `capitalize` | `boolean`                | `false`         | Toon en geef letters als hoofdletters.                |
| `onChange`   | `(code: string) => void` | -               | Wordt aangeroepen met de hele code na elke wijziging. |
| `legend`     | `ReactNode`              | -               | Naam van de groep.                                    |
| `label`      | `ReactNode`              | -               | Label bij de velden.                                  |
| `invalid`    | `boolean`                | `false`         | Markeer de velden als ongeldig.                       |
| `children`   | `ReactNode`              | -               | Extra inhoud na de velden, zoals een foutmelding.     |
