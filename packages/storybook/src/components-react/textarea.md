<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Text Area component

De `Textarea` is een `<textarea>` voor tekst van meer dan één regel, met de styling van de huisstijl. De component bouwt op de Textarea van Utrecht. Voor een complete vraag gebruik je [Form Field Textarea](?path=/docs/rhc-form-field-textarea--docs).

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/textarea-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Textarea } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <>
    <label htmlFor="toelichting">Toelichting</label>
    <Textarea id="toelichting" name="toelichting" rows={5} />
  </>
);
```

### Tekstvak in een formulier

Kies met `rows` een hoogte die past bij de verwachte lengte van het antwoord. Noem een maximum aantal tekens in de beschrijving als je `maxLength` gebruikt.

```tsx
<>
  <label htmlFor="vraag">Uw vraag</label>
  <p id="vraag-uitleg">Maximaal 500 tekens.</p>
  <Textarea aria-describedby="vraag-uitleg" id="vraag" maxLength={500} name="vraag" rows={6} />
</>
```

### Verplicht tekstvak

```tsx
<Textarea id="vraag" inputRequired name="vraag" />
```

### Ongeldig tekstvak

```tsx
<>
  <label htmlFor="vraag">Uw vraag</label>
  <p className="utrecht-form-field-error-message" id="vraag-fout">
    Vul uw vraag in.
  </p>
  <Textarea aria-describedby="vraag-fout" id="vraag" invalid name="vraag" />
</>
```

### Alleen-lezen en uitgeschakeld

```tsx
<Textarea defaultValue="Uw eerder verstuurde vraag." id="verstuurd" readOnly />
```

## Toegankelijkheid in de implementatie

- Elk tekstvak heeft een zichtbaar `<label>` met `htmlFor` (WCAG 1.3.1 en 3.3.2).
- Koppel instructies en foutmeldingen met `aria-describedby` (WCAG 1.3.1 en 3.3.1).
- Laat mensen het vak groter maken (`resize`) en zorg dat het bij 400% zoom past (WCAG 1.4.10).

## API Referentie

### Textarea

De `Textarea` accepteert alle attributen van `<textarea>`.

| Prop            | Type      | Default | Beschrijving                                                   |
| --------------- | --------- | ------- | -------------------------------------------------------------- |
| `invalid`       | `boolean` | `false` | Toont de foutstijl en zet `aria-invalid="true"`.               |
| `inputRequired` | `boolean` | `false` | Zet `aria-required="true"` zonder de validatie van de browser. |
| `rows`          | `number`  | -       | Zichtbare hoogte in regels.                                    |
| `maxLength`     | `number`  | -       | Maximaal aantal tekens.                                        |
| `required`      | `boolean` | -       | Verplicht veld met validatie door de browser.                  |
| `readOnly`      | `boolean` | -       | Alleen-lezen.                                                  |
| `disabled`      | `boolean` | -       | Schakelt het tekstvak uit.                                     |
| `className`     | `string`  | -       | Extra CSS-classes.                                             |
