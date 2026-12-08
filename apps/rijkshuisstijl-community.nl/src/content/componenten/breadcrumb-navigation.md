<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Op websites met meerdere niveaus van pagina's, zodat gebruikers zien waar ze zijn en snel naar een hoger niveau kunnen gaan.
- Op pagina's waar bezoekers vaak via een zoekmachine binnenkomen, zodat ze de context van de pagina begrijpen.

## Wanneer niet gebruiken

- Op een website met maar één of twee niveaus. Een kruimelpad voegt dan weinig toe.
- Om de stappen van een formulier te tonen. Een kruimelpad toont de plek in de website, niet de voortgang in een taak.
- Als vervanging van de hoofdnavigatie. Gebruik daarvoor de [Navigation Bar](/navigation-bar/).
- Op de homepage.

## Gebruikspatronen

### Kruimelpad met huidige pagina

Het kruimelpad begint bij de homepage en eindigt bij de huidige pagina. De huidige pagina is geen link en is gemarkeerd als huidige pagina.

### Kruimelpad op een klein scherm

Op een klein scherm kan het kruimelpad lang worden. Toon dan alleen een link naar het niveau erboven ("Terug naar …"), of laat de items doorlopen op meerdere regels.

## Zo moet het niet

- Het kruimelpad gebruiken om de geschiedenis van de bezoeker te tonen. Het toont de structuur van de website.
- De huidige pagina als link laten werken. Een link naar dezelfde pagina verwart gebruikers.

## Inhoud en tekst

- Gebruik voor elk item de (korte) titel van de pagina.
- Noem het eerste item "Home" of de naam van de website.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                      | Niveau | Wat betekent dit bij het gebruik                                                                                                     |
| :------------------------------------------------------------------- | :----- | :----------------------------------------------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)      | A      | Het kruimelpad is een `nav`-landmark met een geordende lijst van links. Het scheidingsteken is decoratief en wordt niet voorgelezen. |
| [2.4.1 Blokken omzeilen](https://nldesignsystem.nl/wcag/2.4.1/)      | A      | Geef de navigatie een eigen naam, zoals "Kruimelpad", zodat gebruikers van een schermlezer het kunnen herkennen en overslaan.        |
| [2.4.4 Linkdoel (in context)](https://nldesignsystem.nl/wcag/2.4.4/) | A      | Elke link beschrijft de pagina waar hij naartoe gaat.                                                                                |
| [2.4.8 Locatie](https://nldesignsystem.nl/wcag/2.4.8/)               | AAA    | Het kruimelpad laat zien waar de pagina zich binnen de website bevindt.                                                              |
| [3.2.3 Consistente navigatie](https://nldesignsystem.nl/wcag/3.2.3/) | AA     | Het kruimelpad staat op elke pagina op dezelfde plek.                                                                                |
| [4.1.2 Naam, rol, waarde](https://nldesignsystem.nl/wcag/4.1.2/)     | A      | De huidige pagina heeft `aria-current="page"`.                                                                                       |

## Gerelateerde componenten

- [Navigation Bar](/navigation-bar/): de hoofdnavigatie van de website.
- [Side Navigation](/side-navigation/): navigatie binnen een onderdeel van de website.
