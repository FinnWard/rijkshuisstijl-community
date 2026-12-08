<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Page Header component

De `PageHeader` is de `<header>` bovenaan elke pagina. De component voegt zelf geen logo of navigatie toe: die geef je mee als children, meestal een `Logo` en een of twee `NavBar`'s.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/page-header-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

Zet de inhoud in een `rhc-page-section`, zodat die dezelfde breedte en marges krijgt als de rest van de pagina.

```tsx
import { Logo, PageHeader } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <PageHeader>
    <div className="rhc-page-section">
      <div className="rhc-page-section__content">
        <Logo organisation="Organisatie" subtitle="Wat wij doen" />
      </div>
    </div>
  </PageHeader>
);
```

### Header met logo en navigatie

Het `Logo` staat bovenaan, daaronder de `NavBar` met de hoofdonderdelen van de website.

```tsx
import {
  Logo,
  NavBar,
  NavBarIdentity,
  NavBarItem,
  NavBarLink,
  NavBarStart,
  PageHeader,
} from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <PageHeader>
    <div className="rhc-page-section">
      <div className="rhc-page-section__content">
        <Logo organisation="Organisatie" subtitle="Wat wij doen" />
        <NavBar aria-label="Dataregister">
          <NavBarStart>
            <NavBarIdentity href="/" primary>
              Dataregister
            </NavBarIdentity>
            <NavBarItem>
              <NavBarLink href="/">Home</NavBarLink>
            </NavBarItem>
            <NavBarItem>
              <NavBarLink href="/contact/">Contact</NavBarLink>
            </NavBarItem>
          </NavBarStart>
        </NavBar>
      </div>
    </div>
  </PageHeader>
);
```

### Header met extra functies

Zet functies die op elke pagina nodig zijn, zoals zoeken, de taalkeuze of inloggen, in `NavBarEnd`. Voor een website met een megamenu en een tweede navigatiebalk geef je meerdere `NavBar`'s mee, elk met een eigen `aria-label`.

```tsx
import {
  Heading,
  Icon,
  LinkList,
  LinkListLink,
  Logo,
  NavBar,
  NavBarIdentity,
  NavBarItem,
  NavBarLink,
  NavBarMegaMenu,
  NavBarMegaMenuClose,
  NavBarMegaMenuPanel,
  NavBarMegaMenuSeparator,
  NavBarMegaMenuTagline,
  NavBarMegaMenuTrigger,
  NavBarStart,
  PageHeader,
} from '@rijkshuisstijl-community/components-react';

<PageHeader>
  <div className="rhc-page-section">
    <div className="rhc-page-section__content">
      <Logo organisation="Organisatie" subtitle="Wat wij doen">
        <Icon className="dutch-map" icon="nederland-map" />
      </Logo>
      <NavBar aria-label="Overheid.nl">
        <NavBarStart>
          <NavBarIdentity primary href="/">
            Overheid.nl
          </NavBarIdentity>
          <NavBarMegaMenu>
            <NavBarMegaMenuTrigger target="onderwerpen">Kies een onderwerp of dienst</NavBarMegaMenuTrigger>
            <NavBarMegaMenuPanel id="onderwerpen">
              <NavBarMegaMenuTagline>Ingang naar informatie en diensten van alle overheden</NavBarMegaMenuTagline>
              <NavBarMegaMenuSeparator />
              <div className="rhc-grid">
                <div className="rhc-grid__cell rhc-grid__cell-d-3">
                  <Heading appearanceLevel={5} level={3}>
                    Diensten van de overheid
                  </Heading>
                  <LinkList>
                    <LinkListLink href="/">Dienstenoverzicht</LinkListLink>
                  </LinkList>
                </div>
              </div>

              <NavBarMegaMenuClose target="onderwerpen" />
            </NavBarMegaMenuPanel>
          </NavBarMegaMenu>
        </NavBarStart>
      </NavBar>
      <NavBar aria-label="Dataregister">
        <NavBarStart>
          <NavBarIdentity href="/">Dataregister</NavBarIdentity>
          <NavBarItem>
            <NavBarLink href="/">Data</NavBarLink>
          </NavBarItem>
          <NavBarItem>
            <NavBarLink href="/">Impact</NavBarLink>
          </NavBarItem>
        </NavBarStart>
      </NavBar>
    </div>
  </div>
</PageHeader>;
```

## Anatomie

- **Header**: de `<header class="rhc-page-header">`, de buitenste wrapper.
- **Page section**: `div.rhc-page-section > div.rhc-page-section__content` die je zelf toevoegt, voor de breedte en de marges.
- **Children**: de inhoud die je zelf meegeeft, bijvoorbeeld een `Logo` en een of meer `NavBar`'s.

Zie `SharedHeaderOverheidNl` in het `overheid-nl`-template voor een volledig voorbeeld.

## Toegankelijkheid in de implementatie

- `PageHeader` rendert een `<header>`. Als die niet in een `<article>`, `<aside>`, `<main>`, `<nav>` of `<section>` staat, is het de landmark `banner` (WCAG 1.3.1 en 2.4.1). Gebruik daarom maar één `PageHeader` per pagina, direct in de `<body>`.
- Zet een `SkipLink` vóór de `PageHeader`, zodat toetsenbordgebruikers de navigatie kunnen overslaan (WCAG 2.4.1). Zie [Skip Link](?path=/docs/rijkshuisstijl-skip-link--docs).
- Geef elke `NavBar` in de header een eigen `aria-label`, zodat schermlezers de navigatiegebieden uit elkaar houden (WCAG 2.4.1 en 4.1.2).
- Houd de volgorde van de header gelijk op alle pagina's (WCAG 3.2.3 en 3.2.4).

## API Referentie

### PageHeader

Overige HTML-attributen worden doorgegeven aan de `<header>`.

| Prop        | Type        | Default | Beschrijving                        |
| ----------- | ----------- | ------- | ----------------------------------- |
| `children`  | `ReactNode` | -       | Verplicht. De inhoud van de header. |
| `className` | `string`    | -       | Extra CSS-classes.                  |
