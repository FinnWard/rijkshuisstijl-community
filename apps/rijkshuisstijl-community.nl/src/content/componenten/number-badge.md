<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om een aantal te tonen dat de aandacht moet trekken, zoals het aantal ongelezen berichten of het aantal resultaten bij een filter.

## Wanneer niet gebruiken

- Als het aantal niet belangrijk is, maar alleen dát er iets nieuws is. Gebruik dan een [Dot Badge](/dot-badge/).
- Voor andere informatie dan een getal, zoals een status. Gebruik dan een Data Badge.

## Gebruikspatronen

### Aantal bij een link

Het getal staat naast de tekst van een link of navigatie-item, bijvoorbeeld "Berichten 3".

### Aantal met toelichting voor schermlezers

Een los getal zegt een gebruiker van een schermlezer weinig. Geef een toelichting, zoals "3 ongelezen berichten", die alleen voor schermlezers zichtbaar is.

## Zo moet het niet

- Een badge met het getal 0. Laat de badge dan weg.
- Heel grote getallen. Toon bijvoorbeeld "99+".

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                   | Niveau | Wat betekent dit bij het gebruik                                                          |
| :---------------------------------------------------------------- | :----- | :---------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)   | A      | Het getal heeft een toelichting die zegt wat er geteld wordt.                             |
| [1.4.3 Contrast (minimum)](https://nldesignsystem.nl/wcag/1.4.3/) | AA     | Het getal heeft genoeg contrast met de achtergrond van de badge.                          |
| [4.1.3 Statusberichten](https://nldesignsystem.nl/wcag/4.1.3/)    | AA     | Verandert het aantal terwijl de gebruiker op de pagina is, meld dat dan aan schermlezers. |

## Gerelateerde componenten

- [Dot Badge](/dot-badge/): als het aantal niet belangrijk is.
- [Navigation Bar](/navigation-bar/): kan een aantal tonen bij een item.
