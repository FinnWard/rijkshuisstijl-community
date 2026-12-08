<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Als de website, of de huidige pagina, ook in andere talen beschikbaar is, zodat gebruikers zelf een taal kunnen kiezen.

## Wanneer niet gebruiken

- Als alleen een paar losse pagina's vertaald zijn. Link dan vanaf die pagina's naar de vertaling.
- Om de taal automatisch te wisselen op basis van de browser of locatie zonder dat de gebruiker dat kan terugdraaien.

## Gebruikspatronen

### Taalkeuze in de header

De taalkeuze staat rechtsboven in de [Page Header](/page-header/), op elke pagina op dezelfde plek. Een knop toont de huidige taal; daaronder opent de lijst met andere talen.

### Taalkeuze als links

Bij weinig talen (twee of drie) kun je de talen ook direct als links tonen, zonder uitklapmenu.

### Taalkeuze zonder icoon

Het wereldbol-icoon is optioneel. Laat het weg als de taalkeuze ook zonder icoon goed te herkennen is.

### Veel talen

Bij veel talen opent een langere lijst. Zet de talen in een logische volgorde, bijvoorbeeld alfabetisch op de naam in de eigen taal.

## Zo moet het niet

- Talen tonen als vlaggen. Een vlag staat voor een land, niet voor een taal.
- De naam van een taal vertalen naar de huidige taal. Schrijf elke taal in de taal zelf: "English", "Deutsch", "Français".
- Na het kiezen van een taal naar de homepage gaan. Ga naar dezelfde pagina in de gekozen taal.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                      | Niveau | Wat betekent dit bij het gebruik                                                            |
| :------------------------------------------------------------------- | :----- | :------------------------------------------------------------------------------------------ |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)      | A      | De taalkeuze is een navigatie met een naam, zoals "Taal kiezen".                            |
| [2.1.1 Toetsenbord](https://nldesignsystem.nl/wcag/2.1.1/)           | A      | De lijst is met het toetsenbord te openen, te doorlopen en te sluiten.                      |
| [3.1.2 Taal van onderdelen](https://nldesignsystem.nl/wcag/3.1.2/)   | AA     | Elke taalnaam heeft het juiste `lang`-attribuut, zodat een schermlezer hem goed uitspreekt. |
| [3.2.3 Consistente navigatie](https://nldesignsystem.nl/wcag/3.2.3/) | AA     | De taalkeuze staat op elke pagina op dezelfde plek.                                         |
| [4.1.2 Naam, rol, waarde](https://nldesignsystem.nl/wcag/4.1.2/)     | A      | De knop geeft door of de lijst open is, en de huidige taal is gemarkeerd.                   |

### Toetsenbord en schermlezer

| Toets             | Wat er gebeurt                                     |
| :---------------- | :------------------------------------------------- |
| `Tab`             | Verplaatst de focus naar de knop van de taalkeuze. |
| `Enter`, `Spatie` | Opent of sluit de lijst met talen.                 |
| `Escape`          | Sluit de lijst en zet de focus terug op de knop.   |

## Gerelateerde componenten

- [Page Header](/page-header/): de plek van de taalkeuze.
- [Navigation Bar](/navigation-bar/): de hoofdnavigatie.
