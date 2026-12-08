<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

Tabs zijn nog niet beschikbaar in de Rijkshuisstijl Community. Deze richtlijnen beschrijven hoe je de component gebruikt zodra hij er is. Wil je helpen? Kijk dan in de [GitHub-repository](https://github.com/nl-design-system/rijkshuisstijl-community).

## Wanneer gebruiken

- Om gerelateerde inhoud in panelen te verdelen, waarvan de gebruiker er steeds één bekijkt. Bijvoorbeeld dezelfde informatie voor verschillende doelgroepen.

## Wanneer niet gebruiken

- Als de gebruiker de inhoud van meerdere panelen tegelijk nodig heeft om te vergelijken.
- Voor stappen die in een volgorde doorlopen moeten worden.
- Om naar andere pagina's te navigeren. Gebruik dan een navigatie.
- Voor inhoud die de meeste bezoekers moeten lezen. Die verdwijnt achter een tab.

## Gebruikspatronen

### Tabs met panelen

Een rij met tabs boven de panelen. De eerste tab is standaard gekozen.

## Zo moet het niet

- Te veel tabs, zodat ze op een klein scherm niet passen.
- Tabs die eruitzien als knoppen of navigatie.

## Inhoud en tekst

- Houd de tekst van een tab kort, één of twee woorden.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                  | Niveau | Wat betekent dit bij het gebruik                                                                  |
| :--------------------------------------------------------------- | :----- | :------------------------------------------------------------------------------------------------ |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)  | A      | De tabs hebben de rollen `tablist`, `tab` en `tabpanel`, en elk paneel is gekoppeld aan zijn tab. |
| [2.1.1 Toetsenbord](https://nldesignsystem.nl/wcag/2.1.1/)       | A      | De tabs zijn met de pijltjestoetsen te kiezen.                                                    |
| [2.4.7 Focus zichtbaar](https://nldesignsystem.nl/wcag/2.4.7/)   | AA     | De tab met focus heeft een duidelijke focusstijl.                                                 |
| [4.1.2 Naam, rol, waarde](https://nldesignsystem.nl/wcag/4.1.2/) | A      | De gekozen tab heeft `aria-selected="true"`.                                                      |

### Toetsenbord en schermlezer

| Toets           | Wat er gebeurt                                                      |
| :-------------- | :------------------------------------------------------------------ |
| `Tab`           | Verplaatst de focus naar de gekozen tab, en daarna naar het paneel. |
| Pijltjestoetsen | Kiest de vorige of volgende tab.                                    |
| `Home`, `End`   | Kiest de eerste of laatste tab.                                     |

## Gerelateerde componenten

- [Accordion](/accordion/): om inhoud in uitklapbare secties te verdelen, die ook tegelijk open kunnen.
