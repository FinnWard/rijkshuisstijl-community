<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Footer component

De `Footer` is de basisstructuur van de paginafooter. Je vult twee slots: `primary` voor het bovenste deel (bijvoorbeeld links in kolommen) en `secondary` voor het onderste deel (bijvoorbeeld juridische links).

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/footer-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

Er is ook een CSS-versie van deze component voor HTML zonder React: zie [Footer (CSS)](?path=/docs/rhc-footer--docs).

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Footer, Link } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Footer
    secondary={
      <div className="rhc-page-footer__navigation">
        <Link href="/privacy/">Privacy</Link>
        <Link href="/cookies/">Cookies</Link>
      </div>
    }
  />
);
```

### Footer met juridische links

```tsx
<Footer
  secondary={
    <nav aria-label="Juridische informatie" className="rhc-page-footer__navigation">
      <Link href="/privacy/">Privacy</Link>
      <Link href="/cookies/">Cookies</Link>
      <Link href="/toegankelijkheid/">Toegankelijkheid</Link>
    </nav>
  }
/>
```

### Footer met kolommen

Gebruik in `primary` het `rhc-grid`-systeem om de links in kolommen te verdelen.

```tsx
import { Footer, Heading, Link, LinkList, LinkListLink } from '@rijkshuisstijl-community/components-react';

export const MetKolommen = () => (
  <Footer
    primary={
      <div className="rhc-grid">
        <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">
          <Heading appearanceLevel={5} level={2}>
            Service
          </Heading>
          <LinkList>
            <LinkListLink href="/contact/">Contact</LinkListLink>
          </LinkList>
        </div>
      </div>
    }
    secondary={
      <div className="rhc-page-footer__navigation">
        <Link href="/privacy/">Privacy</Link>
      </div>
    }
  />
);
```

### Footer met tagline

Zet de tagline met `Tagline` in een eigen kolom.

```tsx
import { Footer, Tagline } from '@rijkshuisstijl-community/components-react';

export const MetTagline = () => (
  <Footer
    primary={
      <div className="rhc-grid">
        <div className="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">
          <Tagline className="">Ingang naar informatie en diensten van alle overheden</Tagline>
        </div>
        …
      </div>
    }
    secondary={…}
  />
);
```

### Compacte footer

Zonder `primary` krijgt de footer automatisch de compacte weergave.

```tsx
<Footer
  secondary={
    <div className="rhc-page-footer__navigation">
      <Link href="/privacy/">Privacy</Link>
    </div>
  }
/>
```

## Anatomie

| Element                   | Class                                                                                |
| ------------------------- | ------------------------------------------------------------------------------------ |
| Footer                    | `rhc-page-footer rhc-page-section` (met `rhc-page-footer--compact` zonder `primary`) |
| Bovenste en onderste deel | `rhc-page-footer__primary`, `rhc-page-footer__secondary`                             |
| Rij met links             | `rhc-page-footer__navigation`                                                        |
| Tagline                   | `rhc-page-footer__tagline`                                                           |

## Toegankelijkheid in de implementatie

- De footer rendert een `<footer>`-element. Op paginaniveau is dat de `contentinfo`-landmark (WCAG 1.3.1).
- Geef koppen in de kolommen een niveau dat past in de koppenstructuur, en pas het uiterlijk aan met `appearanceLevel`.
- Heb je meerdere navigatieblokken, geef ze dan elk een `<nav>` met een eigen `aria-label` (WCAG 2.4.1).

## API Referentie

### Footer

| Prop        | Type        | Default | Beschrijving                                                         |
| ----------- | ----------- | ------- | -------------------------------------------------------------------- |
| `primary`   | `ReactNode` | -       | Inhoud van het bovenste deel. Zonder `primary` is de footer compact. |
| `secondary` | `ReactNode` | -       | Inhoud van het onderste deel. Verplicht.                             |

### Tagline

| Prop        | Type        | Default | Beschrijving                                                                               |
| ----------- | ----------- | ------- | ------------------------------------------------------------------------------------------ |
| `children`  | `ReactNode` | -       | Tekst van de tagline. Verplicht.                                                           |
| `className` | `string`    | -       | Extra class. Verplicht in het type; geef een lege string mee als je geen class nodig hebt. |
| `compact`   | `boolean`   | `false` | Stijl voor een compacte footer.                                                            |
