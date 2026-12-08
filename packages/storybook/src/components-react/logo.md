<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Logo component

De `Logo` rendert een `<figure>` met een beeldmerk en optioneel de naam van de organisatie en een ondertitel. Het beeldmerk geef je zelf mee als children: de component bevat niet het officiële logo van de Rijksoverheid.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/logo-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Logo } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Logo organisation="Ministerie van Voorbeeldzaken">
    <img alt="" src="/embleem.svg" />
  </Logo>
);
```

### Logo met naam van de organisatie

```tsx
<Logo organisation="Ministerie van Voorbeeldzaken">
  <img alt="" src="/embleem.svg" />
</Logo>
```

### Logo zonder organisatie

Zonder `organisation` staat alleen het beeldmerk er. Het beeldmerk heeft dan een tekstalternatief nodig.

```tsx
<Logo>
  <img alt="Ministerie van Voorbeeldzaken" src="/embleem.svg" />
</Logo>
```

### Logo als link naar de homepage

Met `href` wordt de inhoud een link. Extra attributen voor de link geef je mee met `hrefProps`.

```tsx
<Logo
  href="/"
  hrefProps={{ 'aria-label': 'Ministerie van Voorbeeldzaken, naar de homepage' }}
  organisation="Ministerie van Voorbeeldzaken"
>
  <img alt="" src="/embleem.svg" />
</Logo>
```

### Logo met ondertitel

```tsx
<Logo organisation="Rijkshuisstijl Community" subtitle="NL Design System">
  <img alt="" src="/embleem.svg" />
</Logo>
```

## Kleuren van het lint

De component heeft niet de officiële kleuren van het lint van de Rijksoverheid. Stel die in met design tokens:

```css
.mijn-thema {
  --logo-image-background-color: var(--rhc-color-lintblauw-500);
  --logo-image-color: var(--rhc-color-wit);
}
```

Buiten officiële media van de Rijksoverheid mag het logo van de Rijksoverheid niet worden gebruikt. In deze Storybook wordt daarom het icoon `nederland-map` gebruikt.

## Toegankelijkheid in de implementatie

- Staat de naam van de organisatie als tekst in het logo, geef het beeldmerk dan `alt=""`, zodat de naam niet twee keer wordt voorgelezen (WCAG 1.1.1).
- Een logo als link heeft een naam die het doel beschrijft, zoals "Naar de homepage" (WCAG 2.4.4).

## API Referentie

### Logo

Overige attributen van `<figure>` worden doorgegeven.

| Prop           | Type                                      | Default | Beschrijving                                 |
| -------------- | ----------------------------------------- | ------- | -------------------------------------------- |
| `organisation` | `ReactNode`                               | -       | Naam van de organisatie.                     |
| `subtitle`     | `ReactNode`                               | -       | Ondertitel; alleen samen met `organisation`. |
| `href`         | `string`                                  | -       | Maakt het logo een link.                     |
| `hrefProps`    | `AnchorHTMLAttributes<HTMLAnchorElement>` | -       | Extra attributen voor de link.               |
| `children`     | `ReactNode`                               | -       | Het beeldmerk.                               |
