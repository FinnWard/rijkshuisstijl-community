<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Als hoofdnavigatie van de website, bovenaan elke pagina, met links naar de belangrijkste onderdelen.

## Wanneer niet gebruiken

- Voor navigatie binnen één onderdeel van de website. Gebruik dan een [Side Navigation](/side-navigation/).
- Om de plek van de pagina in de website te tonen. Gebruik dan een [Breadcrumb Navigation](/breadcrumb-navigation/).
- Voor acties, zoals uitloggen of een formulier starten. Gebruik daarvoor een [Button](/button/), bijvoorbeeld in de [Page Header](/page-header/).

## Gebruikspatronen

### Hoofdnavigatie

Een rij met links naar de hoofdonderdelen van de website. Op een smal scherm klapt de navigatie in tot een menuknop.

### Navigatie met identiteit

De naam of het logo van de website staat aan het begin van de navigatiebalk.

### Navigatie met items aan het einde

Aan het einde van de balk staan aanvullende links, zoals "Zoeken", "Inloggen" of de taalkeuze.

### Huidige pagina

Het item van het onderdeel waar de gebruiker is, is gemarkeerd als huidige pagina.

### Navigatie met iconen

Iconen bij de links ondersteunen de herkenbaarheid. Gebruik ze bij alle items of bij geen enkel item.

### Megamenu

Een item kan een groot uitklapmenu openen met links per categorie. Gebruik dit alleen bij een grote website met veel onderdelen.

## Zo moet het niet

- Te veel items. Houd het bij ongeveer vijf tot zeven hoofdonderdelen.
- De volgorde of de namen van de items per pagina veranderen.
- Een megamenu dat opent bij hover zonder dat het met het toetsenbord te openen is.

## Inhoud en tekst

- Gebruik korte, herkenbare namen voor de items, bij voorkeur één of twee woorden.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                      | Niveau | Wat betekent dit bij het gebruik                                                                 |
| :------------------------------------------------------------------- | :----- | :----------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)      | A      | De navigatie is een `nav`-landmark met een naam, zoals "Hoofdmenu". De links staan in een lijst. |
| [1.4.10 Reflow](https://nldesignsystem.nl/wcag/1.4.10/)              | AA     | Op een smal scherm of bij 400% zoom is de navigatie bruikbaar zonder horizontaal te scrollen.    |
| [2.1.1 Toetsenbord](https://nldesignsystem.nl/wcag/2.1.1/)           | A      | De menuknop en het megamenu zijn met het toetsenbord te openen en te sluiten.                    |
| [2.4.1 Blokken omzeilen](https://nldesignsystem.nl/wcag/2.4.1/)      | A      | Gebruik een [Skip Link](/skip-link/) zodat gebruikers de navigatie kunnen overslaan.             |
| [2.4.8 Locatie](https://nldesignsystem.nl/wcag/2.4.8/)               | AAA    | Het onderdeel waar de gebruiker is, is gemarkeerd met `aria-current`.                            |
| [3.2.3 Consistente navigatie](https://nldesignsystem.nl/wcag/3.2.3/) | AA     | De navigatie staat op elke pagina op dezelfde plek, in dezelfde volgorde.                        |
| [4.1.2 Naam, rol, waarde](https://nldesignsystem.nl/wcag/4.1.2/)     | A      | De menuknop geeft met `aria-expanded` door of het menu open is.                                  |

### Toetsenbord en schermlezer

| Toets             | Wat er gebeurt                              |
| :---------------- | :------------------------------------------ |
| `Tab`             | Verplaatst de focus naar het volgende item. |
| `Enter`, `Spatie` | Opent of sluit het menu of megamenu.        |
| `Escape`          | Sluit het geopende menu.                    |

## Gerelateerde componenten

- [Page Header](/page-header/): de header waarin de navigatie staat.
- [Side Navigation](/side-navigation/): navigatie binnen een onderdeel.
- [Skip Link](/skip-link/): om de navigatie over te slaan.
