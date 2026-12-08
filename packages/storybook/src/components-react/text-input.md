<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Text Input component

De `TextInput` is een `<input>` voor één regel tekst, met de styling van de huisstijl. De component bouwt op de Textbox van Utrecht. Het label voeg je zelf toe; voor een complete vraag met label, beschrijving en foutmelding gebruik je [Form Field Text Input](?path=/docs/rhc-form-field-text-input--docs).

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/text-input-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { TextInput } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <>
    <label htmlFor="achternaam">Achternaam</label>
    <TextInput id="achternaam" name="achternaam" />
  </>
);
```

### Tekstveld in een formulier

Kies het juiste `type`, zodat mobiele toetsenborden passen, bijvoorbeeld `email`, `tel` of `url`.

```tsx
<>
  <label htmlFor="email">E-mailadres</label>
  <TextInput id="email" name="email" type="email" />
</>
```

### Tekstveld met automatisch invullen

Gebruik `autoComplete` bij vragen naar gegevens van de gebruiker zelf. Zet `spellCheck={false}` bij gevoelige gegevens: sommige spellingcontrole-extensies sturen de tekst naar externe servers.

```tsx
<>
  <label htmlFor="postcode">Postcode</label>
  <TextInput autoComplete="postal-code" id="postcode" name="postcode" spellCheck={false} />
</>
```

### Verplicht tekstveld

Met `required` controleert de browser het veld. Met `inputRequired` zet je alleen `aria-required`, zodat jij de controle en de foutmelding regelt.

```tsx
<>
  <label htmlFor="voornaam">Voornaam</label>
  <TextInput id="voornaam" inputRequired name="voornaam" />
</>
```

### Ongeldig tekstveld

Met `invalid` krijgt het veld de foutstijl en `aria-invalid="true"`. Koppel de foutmelding met `aria-describedby`.

```tsx
<>
  <label htmlFor="bsn">Burgerservicenummer</label>
  <p className="utrecht-form-field-error-message" id="bsn-fout">
    Vul een burgerservicenummer in van 9 cijfers.
  </p>
  <TextInput aria-describedby="bsn-fout" id="bsn" inputMode="numeric" invalid name="bsn" />
</>
```

### Alleen-lezen en uitgeschakeld

Gebruik `readOnly` voor een waarde die mensen wel moeten kunnen lezen en kopiëren. `disabled` velden zijn niet focusbaar en worden niet verstuurd.

```tsx
<>
  <label htmlFor="dossier">Dossiernummer</label>
  <TextInput defaultValue="2026-00123" id="dossier" readOnly />
</>
```

## Toegankelijkheid in de implementatie

- Elk veld heeft een zichtbaar `<label>` met `htmlFor`; een `placeholder` is geen label (WCAG 1.3.1, 2.5.3 en 3.3.2).
- Gebruik `autoComplete` bij persoonsgegevens (WCAG 1.3.5).
- `invalid` zet `aria-invalid`, maar geeft geen tekst. Toon de fout als tekst en koppel die met `aria-describedby` (WCAG 3.3.1 en 3.3.3).
- Laat de breedte van het veld passen bij het verwachte antwoord, zodat het een hint is voor de lengte.

## API Referentie

### TextInput

De `TextInput` accepteert alle attributen van `<input>`.

| Prop            | Type                                                                                       | Default  | Beschrijving                                                   |
| --------------- | ------------------------------------------------------------------------------------------ | -------- | -------------------------------------------------------------- |
| `type`          | `'text' \| 'email' \| 'tel' \| 'url' \| 'search' \| 'password' \| 'number' \| 'date' \| …` | `'text'` | Het soort invoer.                                              |
| `invalid`       | `boolean`                                                                                  | `false`  | Toont de foutstijl en zet `aria-invalid="true"`.               |
| `inputRequired` | `boolean`                                                                                  | `false`  | Zet `aria-required="true"` zonder de validatie van de browser. |
| `required`      | `boolean`                                                                                  | -        | Verplicht veld met validatie door de browser.                  |
| `readOnly`      | `boolean`                                                                                  | -        | Alleen-lezen.                                                  |
| `disabled`      | `boolean`                                                                                  | -        | Schakelt het veld uit.                                         |
| `autoComplete`  | `string`                                                                                   | -        | Hint voor automatisch invullen.                                |
| `className`     | `string`                                                                                   | -        | Extra CSS-classes.                                             |
