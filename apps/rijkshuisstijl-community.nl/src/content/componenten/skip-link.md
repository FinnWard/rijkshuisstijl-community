<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Op elke pagina waar voor de eigen inhoud herhalende onderdelen staan, zoals de header en de navigatie. Met de skip link gaan toetsenbordgebruikers direct naar de inhoud.

## Wanneer niet gebruiken

- Op een eenvoudige pagina zonder header of navigatie voor de inhoud.
- Op een pagina waar de focus bij het laden al in het belangrijkste veld staat, zoals de zoekpagina van een zoekmachine.

## Gebruikspatronen

### Skip link naar de inhoud

De skip link is het eerste element dat focus krijgt op de pagina. Hij is verborgen tot de gebruiker op `Tab` drukt en springt naar het `main`-element.

### Meerdere skip links

Je kunt skip links maken naar de drie belangrijkste onderdelen, in deze volgorde: de hoofdinhoud, de hoofdnavigatie (als die niet direct volgt) en het zoekveld.

## Zo moet het niet

- Skip links in een `nav`-element. Gebruikers moeten die navigatie dan eerst overslaan. Gebruik een `div` of `p`.
- Een skip link die bij focus over de inhoud heen valt zonder achtergrondkleur, waardoor hij onleesbaar is.
- Per pagina een andere tekst voor de skip link.
- Een skip link vóór een cookiemelding. De cookiemelding komt eerst, dan de skip link.

## Inhoud en tekst

- Gebruik een korte, duidelijke tekst, zoals "Naar de inhoud" of "Direct naar de hoofdinhoud".

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                                        | Niveau | Wat betekent dit bij het gebruik                                                                                                     |
| :------------------------------------------------------------------------------------- | :----- | :----------------------------------------------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)                        | A      | De skip link is een echte link (`a`) naar een anker op de pagina, geen button.                                                       |
| [2.4.1 Blokken omzeilen](https://nldesignsystem.nl/wcag/2.4.1/)                        | A      | Met de skip link slaat de gebruiker de herhalende onderdelen over.                                                                   |
| [2.4.3 Focusvolgorde](https://nldesignsystem.nl/wcag/2.4.3/)                           | A      | De skip link is (na een eventuele cookiemelding) het eerste element met focus. Gebruik daarvoor de plek in de code, niet `tabindex`. |
| [2.4.7 Focus zichtbaar](https://nldesignsystem.nl/wcag/2.4.7/)                         | AA     | De skip link is zichtbaar als hij focus heeft.                                                                                       |
| [2.5.8 Grootte van het aanwijsgebied (minimum)](https://nldesignsystem.nl/wcag/2.5.8/) | AA     | De skip link is groot genoeg om aan te klikken.                                                                                      |
| [3.2.3 Consistente navigatie](https://nldesignsystem.nl/wcag/3.2.3/)                   | AA     | De skip link staat op elke pagina op dezelfde plek.                                                                                  |
| [3.2.4 Consistente identificatie](https://nldesignsystem.nl/wcag/3.2.4/)               | AA     | De skip link heeft op elke pagina dezelfde tekst.                                                                                    |

### Toetsenbord en schermlezer

| Toets   | Wat er gebeurt                                       |
| :------ | :--------------------------------------------------- |
| `Tab`   | Toont de skip link als eerste element van de pagina. |
| `Enter` | Verplaatst de focus naar de hoofdinhoud.             |

Op macOS moet de gebruiker soms eerst toetsenbordnavigatie aanzetten in de systeeminstellingen of de browser.

## Gerelateerde componenten

- [Page Header](/page-header/): de header die je met de skip link overslaat.
- [Navigation Bar](/navigation-bar/): de navigatie die je met de skip link overslaat.
