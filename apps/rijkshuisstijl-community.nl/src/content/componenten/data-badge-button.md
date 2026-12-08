<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om filters of labels te tonen die de gebruiker met één klik aan of uit kan zetten, bijvoorbeeld in een overzicht van berichten of zoekresultaten.
- Om gekozen filters te tonen die de gebruiker weer kan verwijderen.

## Wanneer niet gebruiken

- Voor een label dat alleen informatie geeft en niet klikbaar is. Gebruik dan een Data Badge.
- Voor een actie die niets met filteren of selecteren te maken heeft. Gebruik dan een [Button](/button/).
- Voor keuzes in een formulier. Gebruik dan een [Checkbox](/checkbox/) of [Radio Button](/radio-button/).

## Gebruikspatronen

### Filter aan- en uitzetten

De Data Badge Button werkt als een schakelaar: aangezet (pressed) betekent dat het filter actief is. Klik nogmaals om het filter uit te zetten.

### Filter met icoon

Een icoon voor of na de tekst kan de betekenis ondersteunen, bijvoorbeeld een kruisje om aan te geven dat een gekozen filter verwijderd kan worden.

### Meerdere filters

Zet meerdere Data Badge Buttons in een lijst (Badge List). Geef de lijst een naam, zoals "Filter op categorie".

## Zo moet het niet

- De status (aan of uit) alleen met kleur tonen.
- Filters die de pagina laten herladen en de focus naar boven verplaatsen. De gebruiker raakt dan zijn plek kwijt.

## Inhoud en tekst

- Houd de tekst kort: één of twee woorden.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                  | Niveau | Wat betekent dit bij het gebruik                                                                                |
| :--------------------------------------------------------------- | :----- | :-------------------------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)  | A      | Een groep filters staat in een lijst of groep met een naam die zegt waarop gefilterd wordt.                     |
| [1.4.1 Gebruik van kleur](https://nldesignsystem.nl/wcag/1.4.1/) | A      | Of een filter aan staat is niet alleen aan de kleur te zien.                                                    |
| [2.1.1 Toetsenbord](https://nldesignsystem.nl/wcag/2.1.1/)       | A      | Elk filter is met het toetsenbord aan en uit te zetten.                                                         |
| [4.1.2 Naam, rol, waarde](https://nldesignsystem.nl/wcag/4.1.2/) | A      | De button geeft met `aria-pressed` door of het filter actief is.                                                |
| [4.1.3 Statusberichten](https://nldesignsystem.nl/wcag/4.1.3/)   | AA     | Verandert het aantal resultaten, meld dat dan aan gebruikers van een schermlezer, bijvoorbeeld "12 resultaten". |

### Toetsenbord en schermlezer

| Toets             | Wat er gebeurt                       |
| :---------------- | :----------------------------------- |
| `Tab`             | Verplaatst de focus naar het filter. |
| `Enter`, `Spatie` | Zet het filter aan of uit.           |

## Gerelateerde componenten

- [Button](/button/): voor andere acties.
- [Checkbox Group](/checkbox-group/): voor filters in een formulier.
