<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Navigation Bar component (CSS)

De Navigation Bar in CSS is de hoofdnavigatie van een pagina, opgebouwd met CSS-classes op gewone HTML. Op smalle schermen klapt de balk in achter een menuknop, met de native Popover API. Werk je met React, gebruik dan de [Navigation Bar in React](?path=/docs/rhc-nav-bar--docs); die regelt ook het kleine beetje JavaScript dat nodig is.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/navigation-bar-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/navigation-bar-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Alle CSS-componenten samen installeer je met `@rijkshuisstijl-community/components-css`.

## Gebruik

### Eenvoudig voorbeeld

```html
<nav class="rhc-nav-bar" aria-label="Hoofdnavigatie" style="--rhc-nav-bar-anchor: --hoofdnavigatie">
  <div class="rhc-nav-bar__menu" id="hoofdnavigatie-menu" popover="auto">
    <button class="rhc-nav-bar__toggle rhc-nav-bar__link" popovertarget="hoofdnavigatie-menu">
      <span class="utrecht-icon rhc-nav-bar__toggle-icon-open"><!-- menu-icoon --></span>
      <span class="utrecht-icon rhc-nav-bar__toggle-icon-close"><!-- kruis-icoon --></span>
      <span class="rhc-nav-bar__toggle-label">Menu</span>
    </button>
    <ul class="rhc-nav-bar__list rhc-nav-bar__list--start">
      <li class="rhc-nav-bar__item">
        <a class="rhc-nav-bar__link" href="/">Home</a>
      </li>
      <li class="rhc-nav-bar__item">
        <a class="rhc-nav-bar__link" aria-current="page" href="/nieuws">Nieuws</a>
      </li>
    </ul>
    <ul class="rhc-nav-bar__list rhc-nav-bar__list--end"></ul>
  </div>
</nav>
```

### Hoofdnavigatie

Geef elke balk een `aria-label` die past bij de inhoud, zoals "Hoofdnavigatie" of "Dataregister", en een unieke anchor-naam in `--rhc-nav-bar-anchor`. Het `id` van het menu is het doel van de menuknop (`popovertarget`).

### Navigatie met identiteit

Zet de naam van de website als eerste item in de begin-lijst, met `rhc-nav-bar-identity` en `rhc-nav-bar__item--persistent`, zodat die ook op smalle schermen zichtbaar blijft.

```html
<nav class="rhc-nav-bar" aria-label="Dataregister" style="--rhc-nav-bar-anchor: --dataregister">
  <div class="rhc-nav-bar__menu" id="dataregister-menu" popover="auto">
    <button class="rhc-nav-bar__toggle rhc-nav-bar__link" popovertarget="dataregister-menu">
      <span class="utrecht-icon rhc-nav-bar__toggle-icon-open"><!-- menu-icoon --></span>
      <span class="utrecht-icon rhc-nav-bar__toggle-icon-close"><!-- kruis-icoon --></span>
      <span class="rhc-nav-bar__toggle-label">Menu</span>
    </button>
    <ul class="rhc-nav-bar__list rhc-nav-bar__list--start">
      <li class="rhc-nav-bar__item rhc-nav-bar__item--persistent rhc-nav-bar-identity">
        <a class="rhc-link rhc-nav-bar-identity__link" href="/">Dataregister</a>
      </li>
      <li class="rhc-nav-bar__item">
        <a class="rhc-nav-bar__link" href="/">Data</a>
      </li>
    </ul>
    <ul class="rhc-nav-bar__list rhc-nav-bar__list--end">
      <li class="rhc-nav-bar__item">
        <a class="rhc-nav-bar__link" href="/inloggen">Inloggen</a>
      </li>
    </ul>
  </div>
</nav>
```

### Navigatie met items aan het einde

Zet hulpfuncties, zoals inloggen of de taalkeuze, in de lijst met `rhc-nav-bar__list--end`; zie het voorbeeld hierboven.

### Huidige pagina

Zet `aria-current="page"` op de link naar de huidige pagina. Die krijgt dan een eigen kleur en onderstreping.

```html
<li class="rhc-nav-bar__item">
  <a class="rhc-nav-bar__link" aria-current="page" href="/nieuws">Nieuws</a>
</li>
```

### Navigatie met iconen

Zet het icoon vóór of na de `rhc-nav-bar__label`. Met `rhc-nav-bar__label--sr-only` is alleen het icoon zichtbaar en blijft de tekst beschikbaar voor schermlezers.

```html
<li class="rhc-nav-bar__item rhc-nav-bar__item--persistent">
  <a class="rhc-nav-bar__link" href="/profiel">
    <span class="utrecht-icon" aria-hidden="true"><!-- user-icoon --></span>
    <span class="rhc-nav-bar__label rhc-nav-bar__label--sr-only">Mijn profiel</span>
  </a>
</li>
```

### Identity primary

Gebruik `rhc-nav-bar-identity--primary` voor een grotere, opvallende identity, bijvoorbeeld op de eerste balk boven een tweede balk.

```html
<li class="rhc-nav-bar__item rhc-nav-bar__item--persistent rhc-nav-bar-identity rhc-nav-bar-identity--primary">
  <a class="rhc-link rhc-nav-bar-identity__link" href="/">Overheid.nl</a>
</li>
```

### Megamenu

Een megamenu is een item met `rhc-nav-bar__megamenu-item`, een knop met `popovertarget` en een paneel met `popover="auto"`.

```html
<li class="rhc-nav-bar__item rhc-nav-bar__megamenu-item">
  <button class="rhc-nav-bar__link rhc-nav-bar__megamenu-trigger" popovertarget="onderwerpen">
    <span class="utrecht-icon rhc-nav-bar__megamenu-icon-open" aria-hidden="true"><!-- menu-icoon --></span>
    <span class="utrecht-icon rhc-nav-bar__megamenu-icon-close" aria-hidden="true"><!-- kruis-icoon --></span>
    <span class="rhc-nav-bar__label">Kies een onderwerp</span>
  </button>
  <div class="rhc-nav-bar__megamenu-panel" id="onderwerpen" popover="auto">
    <div class="rhc-nav-bar__megamenu">
      <p class="rhc-nav-bar__megamenu-tagline">Ingang naar informatie van alle overheden</p>
      <hr class="rhc-nav-bar__megamenu-separator" />
      <!-- inhoud, bijvoorbeeld een rhc-grid met link lists -->
      <button class="rhc-nav-bar__megamenu-close" popovertarget="onderwerpen" popovertargetaction="hide">
        Sluiten
      </button>
    </div>
  </div>
</li>
```

## Anatomie

De Navigation Bar bestaat uit de volgende onderdelen:

- **Menu** (`rhc-nav-bar__menu`): een popover die gesloten gewoon als balk wordt getoond. Op smalle schermen opent de menuknop hem als paneel over de pagina.
- **Lijsten** (`rhc-nav-bar__list`): een lijst aan het begin en een lijst aan het einde (`rhc-nav-bar__list--end`) van de balk.
- **Identity** (`rhc-nav-bar-identity`): de naam of titel van de site, als item in een lijst.
- **Menuknop** (`rhc-nav-bar__toggle`): alleen zichtbaar op smalle schermen. Zet hem als eerste in `rhc-nav-bar__menu`, zodat Tab na het openen de items in gaat; CSS toont hem achteraan in de balk.
- **Link met huidige pagina**: een link met `aria-current="page"` krijgt een eigen kleur en onderstreping.

Op smalle schermen staan alleen items met `rhc-nav-bar__item--persistent` en de menuknop in de balk. De andere items staan in het menu. Openen, sluiten met `Escape` en klikken buiten het menu regelt de native Popover API, zonder JavaScript. Alleen het sluiten als de toetsenbordfocus het menu verlaat vraagt een klein script: roep bij `focusout` op het menu `hidePopover()` aan als het nieuwe focusdoel buiten het menu ligt. De React-component doet dit al.

Geef de balk een unieke anchor-naam via `--rhc-nav-bar-anchor`. Het menu en het megamenu positioneren zich daarmee ten opzichte van de juiste balk.

Browsers zonder CSS anchor positioning gebruiken een fallback: het menu en het megamenu staan dan `position: fixed` op basis van `--rhc-nav-bar-fallback-top`, `--rhc-nav-bar-fallback-bottom`, `--rhc-nav-bar-fallback-left` en `--rhc-nav-bar-fallback-width`. Zet die bij het `toggle`-event van de popover op de waarden van `getBoundingClientRect()` van de balk. De React-component doet dit al. Zonder script staat het megamenu direct onder een balk bovenaan de pagina.

## Toegankelijkheid in de implementatie

- De balk is een `<nav>` met een unieke `aria-label` (WCAG 2.4.1 en 4.1.2).
- De items staan in `<ul>`-lijsten; schermlezers lezen het aantal voor (WCAG 1.3.1).
- Markeer de huidige pagina met `aria-current="page"`, niet alleen met een andere stijl (WCAG 1.4.1).
- Zet de menuknop als eerste in `rhc-nav-bar__menu`, zodat `Tab` na het openen de items in gaat (WCAG 2.4.3).
- Laat het menu sluiten als de toetsenbordfocus het verlaat: roep bij `focusout` `hidePopover()` aan als het nieuwe focusdoel buiten het menu ligt (WCAG 2.1.2 en 2.4.3).
- Geef iconen `aria-hidden="true"`; een link met alleen een icoon houdt zijn tekst in `rhc-nav-bar__label--sr-only` (WCAG 1.1.1).

## API Referentie

| Class                                                                                             | Element                | Beschrijving                                                                            |
| ------------------------------------------------------------------------------------------------- | ---------------------- | --------------------------------------------------------------------------------------- |
| `rhc-nav-bar`                                                                                     | `<nav>`                | De balk. Zet `--rhc-nav-bar-anchor` in de `style`.                                      |
| `rhc-nav-bar__menu`                                                                               | `<div popover="auto">` | Het menu; een balk op brede schermen, een paneel op smalle schermen.                    |
| `rhc-nav-bar__toggle`                                                                             | `<button>`             | De menuknop, alleen zichtbaar op smalle schermen.                                       |
| `rhc-nav-bar__toggle-icon-open`, `rhc-nav-bar__toggle-icon-close`, `rhc-nav-bar__toggle-label`    | `<span>`               | Iconen en tekst van de menuknop.                                                        |
| `rhc-nav-bar__list`                                                                               | `<ul>`                 | Een lijst met items. Voeg `rhc-nav-bar__list--start` of `rhc-nav-bar__list--end` toe.   |
| `rhc-nav-bar__item`                                                                               | `<li>`                 | Een item. Met `rhc-nav-bar__item--persistent` blijft het op smalle schermen in de balk. |
| `rhc-nav-bar__link`                                                                               | `<a>` of `<button>`    | Een link in de balk.                                                                    |
| `rhc-nav-bar__label`                                                                              | `<span>`               | De tekst van een link; met `rhc-nav-bar__label--sr-only` alleen voor schermlezers.      |
| `rhc-nav-bar-identity`                                                                            | `<li>`                 | De naam van de website; `rhc-nav-bar-identity--primary` voor de primaire stijl.         |
| `rhc-nav-bar-identity__link`                                                                      | `<a>`                  | De link van de identity.                                                                |
| `rhc-nav-bar__megamenu-item`                                                                      | `<li>`                 | Item met een megamenu.                                                                  |
| `rhc-nav-bar__megamenu-trigger`                                                                   | `<button>`             | De knop die het megamenu opent.                                                         |
| `rhc-nav-bar__megamenu-panel`                                                                     | `<div popover="auto">` | Het paneel van het megamenu.                                                            |
| `rhc-nav-bar__megamenu`                                                                           | `<div>`                | De inhoud van het paneel.                                                               |
| `rhc-nav-bar__megamenu-tagline`, `rhc-nav-bar__megamenu-separator`, `rhc-nav-bar__megamenu-close` |                        | Tagline, scheidingslijn en sluitknop in het paneel.                                     |

| Custom property                                                                                                              | Beschrijving                                                            |
| ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `--rhc-nav-bar-anchor`                                                                                                       | Unieke anchor-naam van de balk, bijvoorbeeld `--hoofdnavigatie`.        |
| `--rhc-nav-bar-fallback-top`, `--rhc-nav-bar-fallback-bottom`, `--rhc-nav-bar-fallback-left`, `--rhc-nav-bar-fallback-width` | Positie van menu en megamenu in browsers zonder CSS anchor positioning. |
