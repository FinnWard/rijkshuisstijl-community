<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Footer component (CSS)

De Footer in CSS is de basisstructuur voor de footer van de pagina, opgebouwd met CSS-classes op een gewoon `<footer>`-element. De Rijkshuisstijl Community heeft deze component zelf ontwikkeld. Werk je met React, gebruik dan de [Footer in React](?path=/docs/rhc-react-footer--docs).

## Installatie

```bash
pnpm add @rijkshuisstijl-community/footer-css @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/footer-css/dist/index.css` en `@rijkshuisstijl-community/design-tokens/dist/index.css`, en zet de class `rhc-theme` op een voorouder-element. Voor de kolommen heb je ook `@rijkshuisstijl-community/grid-css` en `@rijkshuisstijl-community/section-css` nodig.

## Gebruik

### Eenvoudig voorbeeld

De minimale structuur, met alleen het secondary-deel.

```html
<footer class="rhc-page-footer rhc-page-footer--compact rhc-page-section">
  <div class="rhc-page-footer__secondary rhc-page-section__content">
    <div class="rhc-page-footer__navigation">
      <a class="rhc-link" href="/privacy">Privacy</a>
      <a class="rhc-link" href="/cookies">Cookies</a>
    </div>
  </div>
</footer>
```

### Footer met juridische links

Zet links zoals Privacy, Cookies en Toegankelijkheid in `rhc-page-footer__navigation` in het secondary-deel; zie het eenvoudige voorbeeld.

### Footer met kolommen

Verdeel de links in het primary-deel over kolommen met het `rhc-grid`. Geef de footer een kop; die mag visueel verborgen zijn.

```html
<footer class="rhc-page-footer rhc-page-section">
  <div class="rhc-page-section__content">
    <div class="rhc-page-footer__primary">
      <h2 class="rhc-visually-hidden">Over deze website</h2>
      <div class="rhc-grid">
        <div class="rhc-grid__cell rhc-grid__cell-t-6 rhc-grid__cell-d-3">
          <h3 class="utrecht-heading-5">Service</h3>
          <ul class="utrecht-link-list rhc-link-list">
            <li class="utrecht-link-list__item rhc-link-list__item">
              <a class="utrecht-link-list__link" href="/contact">Contact</a>
            </li>
            <li class="utrecht-link-list__item rhc-link-list__item">
              <a class="utrecht-link-list__link" href="/vragen">Veelgestelde vragen</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="rhc-page-footer__separator">
      <hr class="utrecht-separator rhc-separator" />
    </div>
    <div class="rhc-page-footer__secondary">
      <div class="rhc-page-footer__navigation">
        <a class="rhc-link" href="/privacy">Privacy</a>
      </div>
    </div>
  </div>
</footer>
```

### Footer met tagline

Zet de tagline, zoals "De Rijksoverheid. Voor Nederland", bovenaan het primary-deel.

```html
<div class="rhc-page-footer__primary">
  <div class="rhc-page-footer__tagline">De Rijksoverheid. Voor Nederland</div>
  …
</div>
```

### Compacte footer

Met `rhc-page-footer--compact` laat je het primary-deel weg en toon je alleen de tagline en de links in het secondary-deel.

```html
<footer class="rhc-page-footer rhc-page-footer--compact rhc-page-section">
  <div class="rhc-page-footer__secondary rhc-page-section__content">
    <div class="rhc-page-footer__tagline">De Rijksoverheid. Voor Nederland</div>
    <div class="rhc-page-footer__navigation">…</div>
  </div>
</footer>
```

## Anatomie

- **Primary** (`rhc-page-footer__primary`): het bovenste deel, meestal links in kolommen per onderwerp.
- **Tagline** (`rhc-page-footer__tagline`): een korte tekstregel boven de links.
- **Separator** (`rhc-page-footer__separator`): de lijn tussen het primary- en het secondary-deel.
- **Secondary** (`rhc-page-footer__secondary`): het onderste deel, meestal voor juridische links.
- **Navigatie** (`rhc-page-footer__navigation`): de rij links in het secondary-deel.

## Toegankelijkheid in de implementatie

- Gebruik één `<footer>` direct in de `<body>`; dat is de landmark `contentinfo` (WCAG 1.3.1 en 2.4.1).
- Geef de kolommen koppen in een logische volgorde, onder een (eventueel visueel verborgen) `<h2>` (WCAG 1.3.1 en 2.4.6).
- Maak van een groep links een lijst; schermlezers lezen dan het aantal voor (WCAG 1.3.1).
- Houd de footer op alle pagina's gelijk (WCAG 3.2.3).
- De tagline is tekst, geen kop.

## API Referentie

| Class                         | Element    | Beschrijving                                     |
| ----------------------------- | ---------- | ------------------------------------------------ |
| `rhc-page-footer`             | `<footer>` | De footer. Gebruik samen met `rhc-page-section`. |
| `rhc-page-footer--compact`    | `<footer>` | De compacte variant.                             |
| `rhc-page-footer__primary`    | `<div>`    | Het bovenste deel.                               |
| `rhc-page-footer__tagline`    | `<div>`    | De tagline.                                      |
| `rhc-page-footer__separator`  | `<div>`    | Wrapper om de scheidingslijn.                    |
| `rhc-page-footer__secondary`  | `<div>`    | Het onderste deel.                               |
| `rhc-page-footer__navigation` | `<div>`    | De rij links in het secondary-deel.              |
