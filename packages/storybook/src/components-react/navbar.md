<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Navigation Bar component

De `NavBar` is de hoofdnavigatie van een pagina. De onderdelen, zoals `NavBarStart`, `NavBarItem` en `NavBarMegaMenu`, zijn losse exports. Zo werken ze zowel in client components als in React Server Components. De balk heeft twee kanten, `NavBarStart` en `NavBarEnd`; wat je daarin zet bepaal je zelf.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/navigation-bar-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

Er is ook een CSS-versie van deze component voor HTML zonder React: zie [Navigation Bar (CSS)](?path=/docs/css-navbar--docs).

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { NavBar, NavBarItem, NavBarLink, NavBarStart } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <NavBar>
    <NavBarStart>
      <NavBarItem>
        <NavBarLink href="/">Home</NavBarLink>
      </NavBarItem>
      <NavBarItem>
        <NavBarLink href="/nieuws/">Nieuws</NavBarLink>
      </NavBarItem>
      <NavBarItem>
        <NavBarLink href="/contact/">Contact</NavBarLink>
      </NavBarItem>
    </NavBarStart>
  </NavBar>
);
```

### Hoofdnavigatie

Geef elke balk een `aria-label` die past bij de inhoud, zeker als er meer dan één balk op de pagina staat. Met `toggleLabel` geef je de menuknop op smalle schermen een naam.

```tsx
<NavBar aria-label="Hoofdnavigatie" toggleLabel="Menu">
  <NavBarStart>…</NavBarStart>
</NavBar>
```

### Navigatie met identiteit

Gebruik `NavBarIdentity` voor de naam van de website, als eerste item in `NavBarStart`. Met `primary` krijgt de identiteit de stijl voor de bovenste balk.

```tsx
<NavBar aria-label="Dataregister">
  <NavBarStart>
    <NavBarIdentity href="/" primary>
      Dataregister
    </NavBarIdentity>
    <NavBarItem>
      <NavBarLink href="/data/">Data</NavBarLink>
    </NavBarItem>
  </NavBarStart>
</NavBar>
```

### Navigatie met items aan het einde

Zet hulpfuncties, zoals zoeken, inloggen of de taalkeuze, in `NavBarEnd`. Een eigen item, zoals de `LanguageNavigation`, zet je in een `NavBarItem`.

```tsx
<NavBar aria-label="Dataregister">
  <NavBarStart>…</NavBarStart>
  <NavBarEnd>
    <NavBarItem>
      <NavBarLink href="/inloggen/">Inloggen</NavBarLink>
    </NavBarItem>
    <NavBarItem persistOnSmallViewport>
      <LanguageNavigation aria-label="Taalkeuze" defaultSelectedLanguage="Nederlands">
        …
      </LanguageNavigation>
    </NavBarItem>
  </NavBarEnd>
</NavBar>
```

### Huidige pagina

Markeer de link naar de huidige pagina met `current`; die krijgt dan `aria-current="page"`.

```tsx
<NavBarItem>
  <NavBarLink current href="/nieuws/">
    Nieuws
  </NavBarLink>
</NavBarItem>
```

### Navigatie met iconen

Met `icon` en `iconEnd` zet je een icoon voor of na de tekst. Met `iconOnly` is alleen het icoon zichtbaar; de tekst blijft beschikbaar voor schermlezers.

```tsx
<NavBarEnd>
  <NavBarItem>
    <NavBarLink href="/zoeken/" icon={<Icon icon="zoek" />}>
      Zoeken
    </NavBarLink>
  </NavBarItem>
  <NavBarItem persistOnSmallViewport>
    <NavBarLink href="/profiel/" icon={<Icon icon="user" />} iconOnly>
      Mijn profiel
    </NavBarLink>
  </NavBarItem>
</NavBarEnd>
```

### Megamenu

Plaats een `NavBarMegaMenu` in `NavBarStart` of `NavBarEnd`, met daarin een `NavBarMegaMenuTrigger` en een `NavBarMegaMenuPanel`. Op brede schermen opent de Trigger het paneel onder de balk; op smalle schermen zijn de Trigger en de `NavBarMegaMenuClose` verborgen en staat de inhoud van het paneel direct in het menu van de balk.

De onderdelen gebruiken de native Popover API en vinden elkaar via een id, net als `popovertarget` in HTML. Geef het `NavBarMegaMenuPanel` een unieke `id` en geef dezelfde waarde als `target` aan de `NavBarMegaMenuTrigger` en de `NavBarMegaMenuClose`. Waar je de `NavBarMegaMenuClose` in het paneel plaatst bepaal je zelf.

De inhoud van het menu bepaal je zelf. `NavBarMegaMenuTagline` en `NavBarMegaMenuSeparator` zijn er voor de introductietekst, maar de kolommen en links styling je zelf, bijvoorbeeld met `rhc-grid` en `LinkList`:

```tsx
import {
  Heading,
  LinkList,
  LinkListLink,
  NavBar,
  NavBarIdentity,
  NavBarMegaMenu,
  NavBarMegaMenuClose,
  NavBarMegaMenuPanel,
  NavBarMegaMenuSeparator,
  NavBarMegaMenuTagline,
  NavBarMegaMenuTrigger,
  NavBarStart,
} from '@rijkshuisstijl-community/components-react';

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
</NavBar>;
```

## Anatomie

```tsx
<NavBar>
  <NavBarStart>
    <NavBarIdentity />
    <NavBarItem>
      <NavBarLink href="/">Home</NavBarLink>
    </NavBarItem>
    <NavBarMegaMenu>
      <NavBarMegaMenuTrigger target="onderwerpen">Kies een onderwerp of dienst</NavBarMegaMenuTrigger>
      <NavBarMegaMenuPanel id="onderwerpen">
        <NavBarMegaMenuTagline />
        <NavBarMegaMenuSeparator />
        <NavBarMegaMenuClose target="onderwerpen" />
      </NavBarMegaMenuPanel>
    </NavBarMegaMenu>
  </NavBarStart>
  <NavBarEnd>
    <NavBarItem>
      <NavBarLink href="/inloggen">Inloggen</NavBarLink>
    </NavBarItem>
  </NavBarEnd>
</NavBar>
```

- **`NavBarStart`**: items aan het begin van de balk.
- **`NavBarEnd`**: items aan het einde van de balk, bijvoorbeeld zoeken, inloggen of taalkeuze.
- **`NavBarIdentity`**: de naam of titel van de site, meestal als eerste item in `NavBarStart`.
- **`NavBarItem`**: een li die ook de inhoud kan behouden op de navbar op mobiel ipv in het menu.
- **`NavBarLink`**: een link.
- **`NavBarMegaMenu`**: een item met een `NavBarMegaMenuTrigger` die een `NavBarMegaMenuPanel` opent. Een `NavBarMegaMenuClose` in het paneel sluit het weer.
- **Menuknop**: op smalle schermen klappen de items in achter een menuknop. Die voegt `NavBar` zelf toe.

`NavBarStart` en `NavBarEnd` renderen een `<ul>`; de items renderen een `<li>`. Een eigen item, zoals de `LanguageNavigation`, zet je daarom in een `<NavBarItem>`.

### Smalle schermen

Op smalle schermen toont de balk alleen de identity en de menuknop. De menuknop opent een paneel met alle andere items. De inhoud van een `NavBarMegaMenu` staat daar direct in het paneel; de knop van het megamenu wordt dan niet getoond.

Wil je een item ook op smalle schermen in de balk houden, geef het dan de prop `persistOnSmallViewport`. `NavBarIdentity` is standaard `persistent`, dit kan verborgen worden door `hideOnSmallViewport`.

Het menu en het megamenu gebruiken de native Popover API. Ze sluiten via de `Escape`-toets of door ernaast te klikken, en de focus gaat terug naar de knop. Daarnaast sluiten ze als de toetsenbordfocus het paneel verlaat, zodat de focus nooit achter een open paneel verdwijnt.

## Toegankelijkheid in de implementatie

- De balk is een `<nav>` met `aria-label` (standaard "Hoofdnavigatie"). Geef elke balk een eigen naam (WCAG 2.4.1 en 4.1.2).
- `NavBarStart` en `NavBarEnd` zijn lijsten; schermlezers lezen het aantal items voor (WCAG 1.3.1).
- Gebruik `current` voor de huidige pagina, niet alleen een andere stijl (WCAG 1.4.1).
- De menuknop en het megamenu gebruiken de Popover API. `Escape` of een klik ernaast sluit het paneel en zet de focus terug op de knop. Het paneel sluit ook als de toetsenbordfocus het verlaat (WCAG 2.1.2 en 2.4.3).
- De menuknop staat in de DOM vóór de items, zodat `Tab` na het openen direct de items in gaat.
- Een `NavBarLink` met `iconOnly` heeft altijd tekst nodig als children: dat is de naam voor schermlezers (WCAG 1.1.1).

## API Referentie

### NavBar

| Prop          | Type      | Default            | Beschrijving                                           |
| ------------- | --------- | ------------------ | ------------------------------------------------------ |
| `children`    | ReactNode | -                  | `NavBarStart` en/of `NavBarEnd`.                       |
| `aria-label`  | string    | `"Hoofdnavigatie"` | Toegankelijke naam van de navigatie.                   |
| `toggleLabel` | string    | `"Menu"`           | Toegankelijke naam van de menuknop op smalle schermen. |
| `className`   | string    | -                  | Extra CSS class names.                                 |

### NavBarStart / NavBarEnd

Renderen een `<ul>` en accepteren alle attributen van een `<ul>`.

| Prop        | Type      | Default | Beschrijving                                                    |
| ----------- | --------- | ------- | --------------------------------------------------------------- |
| `children`  | ReactNode | -       | `NavBarIdentity`, `NavBarItem`, `NavBarMegaMenu` of een `<li>`. |
| `className` | string    | -       | Extra CSS class names.                                          |

### NavBarItem

| Prop                     | Type    | Default | Beschrijving                                    |
| ------------------------ | ------- | ------- | ----------------------------------------------- |
| `persistOnSmallViewport` | boolean | `false` | Blijft op smalle schermen zichtbaar in de balk. |

### NavBarLink

| Prop        | Type         | Default   | Beschrijving                                               |
| ----------- | ------------ | --------- | ---------------------------------------------------------- |
| `href`      | string       | verplicht | De url van de link.                                        |
| `children`  | ReactNode    | verplicht | De tekst van de link.                                      |
| `current`   | boolean      | `false`   | Markeert de huidige pagina met `aria-current="page"`.      |
| `icon`      | ReactElement | -         | Icoon voor de tekst.                                       |
| `iconEnd`   | ReactElement | -         | Icoon na de tekst.                                         |
| `iconOnly`  | boolean      | `false`   | Toont alleen het icoon; de tekst blijft voor schermlezers. |
| `className` | string       | -         | Extra CSS class names.                                     |
| `target`    | string       | -         | Waar de link opent, bijvoorbeeld `_blank`.                 |

### NavBarIdentity

| Prop                  | Type      | Default   | Beschrijving                            |
| --------------------- | --------- | --------- | --------------------------------------- |
| `href`                | string    | verplicht | De URL waar de identity naartoe linkt.  |
| `children`            | ReactNode | verplicht | De naam of titel van de site.           |
| `className`           | string    | -         | Extra CSS class names.                  |
| `primary`             | boolean   | -         | Primary variant voor de hoofd navigatie |
| `hideOnSmallViewport` | boolean   | `false`   | Wordt verborgen op smalle schermen.     |

### NavBarMegaMenu

Rendert een `<li>` en accepteert alle attributen van een `<li>`. Bevat de `Trigger` en het `Panel`.

### NavBarMegaMenuTrigger

| Prop       | Type      | Default   | Beschrijving                                                        |
| ---------- | --------- | --------- | ------------------------------------------------------------------- |
| `target`   | string    | verplicht | De `id` van het `NavBarMegaMenuPanel` dat opent.                    |
| `children` | ReactNode | -         | Tekst van de menuknop, bijvoorbeeld "Kies een onderwerp of dienst". |

### NavBarMegaMenuPanel

| Prop       | Type      | Default   | Beschrijving                                               |
| ---------- | --------- | --------- | ---------------------------------------------------------- |
| `id`       | string    | verplicht | Uniek id, waarnaar `target` van Trigger en Close verwijst. |
| `children` | ReactNode | -         | De inhoud van het megamenu.                                |

### NavBarMegaMenuClose

Een subtle `Button` die het paneel sluit. Alleen zichtbaar op brede schermen.

| Prop       | Type      | Default           | Beschrijving                                     |
| ---------- | --------- | ----------------- | ------------------------------------------------ |
| `target`   | string    | verplicht         | De `id` van het `NavBarMegaMenuPanel` dat sluit. |
| `children` | ReactNode | kruis + "Sluiten" | Inhoud van de knop.                              |

### NavBarMegaMenuTagline

Optionele introductietekst boven de inhoud van het megamenu.

| Prop        | Type      | Default | Beschrijving           |
| ----------- | --------- | ------- | ---------------------- |
| `children`  | ReactNode | -       | De introductietekst.   |
| `className` | string    | -       | Extra CSS class names. |

### NavBarMegaMenuSeparator

Scheidingslijn, bijvoorbeeld tussen de `NavBarMegaMenuTagline` en de rest van de inhoud.

| Prop        | Type   | Default | Beschrijving           |
| ----------- | ------ | ------- | ---------------------- |
| `className` | string | -       | Extra CSS class names. |
