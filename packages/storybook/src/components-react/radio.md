<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Radio Button component

De `Radio` is een `<input type="radio">` met de styling van de huisstijl. De component bouwt op de RadioButton van Utrecht. Het label voeg je zelf toe; voor een complete vraag gebruik je [Form Field Radio Group](?path=/docs/rhc-form-field-radio-group--docs) of [Form Field Radio](?path=/docs/rhc-form-field-radio--docs).

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/radio-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Radio } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <div>
    <Radio id="bezorgen-ja" name="bezorgen" value="ja" />
    <label htmlFor="bezorgen-ja">Ja, bezorg het thuis</label>
  </div>
);
```

### Radio buttons in een formulier

Zet de knoppen in een `RadioGroup` binnen een `Fieldset`. Kies met `defaultChecked` alleen een standaardoptie als die voor de meeste mensen klopt.

```tsx
import { Fieldset, FieldsetLegend, Radio, RadioGroup } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Fieldset>
    <FieldsetLegend>Wilt u het pakket laten bezorgen?</FieldsetLegend>
    <RadioGroup>
      <div>
        <Radio id="bezorgen-ja" name="bezorgen" required value="ja" />
        <label htmlFor="bezorgen-ja">Ja</label>
      </div>
      <div>
        <Radio id="bezorgen-nee" name="bezorgen" required value="nee" />
        <label htmlFor="bezorgen-nee">Nee, ik haal het op</label>
      </div>
    </RadioGroup>
  </Fieldset>
);
```

### Ongeldige keuze

Met `invalid` krijgt de knop de foutstijl en `aria-invalid="true"`. Koppel de foutmelding met `aria-describedby`.

```tsx
<>
  <p className="utrecht-form-field-error-message" id="bezorgen-fout">
    Kies of u het pakket wilt laten bezorgen.
  </p>
  <div>
    <Radio aria-describedby="bezorgen-fout" id="bezorgen-ja" invalid name="bezorgen" value="ja" />
    <label htmlFor="bezorgen-ja">Ja</label>
  </div>
</>
```

## Toegankelijkheid in de implementatie

- Elke `Radio` heeft een zichtbaar `<label>` dat met `htmlFor` aan de `id` is gekoppeld. Dan is ook het label klikbaar (WCAG 1.3.1, 2.5.3 en 3.3.2).
- Geef knoppen in dezelfde groep dezelfde `name`. De browser regelt dan de toetsenbordbediening: `Tab` gaat naar de groep, de pijltjestoetsen kiezen een optie (WCAG 2.1.1).
- `invalid` zet `aria-invalid`, maar geeft geen tekst. Toon de foutmelding als tekst en koppel die met `aria-describedby` (WCAG 3.3.1).
- Gebruik `disabled` met mate: uitgeschakelde knoppen zijn niet focusbaar en worden door veel schermlezers overgeslagen.

## API Referentie

### Radio

De `Radio` accepteert alle attributen van `<input>`. `type` is altijd `radio`.

| Prop                       | Type      | Default | Beschrijving                                               |
| -------------------------- | --------- | ------- | ---------------------------------------------------------- |
| `invalid`                  | `boolean` | `false` | Toont de foutstijl en zet `aria-invalid="true"`.           |
| `name`                     | `string`  | -       | Naam van de groep; dezelfde voor alle knoppen in de groep. |
| `value`                    | `string`  | -       | De waarde die wordt verstuurd.                             |
| `checked / defaultChecked` | `boolean` | -       | Of de knop gekozen is (controlled of uncontrolled).        |
| `disabled`                 | `boolean` | -       | Schakelt de knop uit.                                      |
| `required`                 | `boolean` | -       | Maakt een keuze in de groep verplicht.                     |
| `className`                | `string`  | -       | Extra CSS-classes.                                         |
