<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om te navigeren tussen pagina's binnen één onderdeel van de website, zoals de onderdelen van een mijn-omgeving of de hoofdstukken van een handleiding.

## Wanneer niet gebruiken

- Als hoofdnavigatie van de website. Gebruik dan een [Navigation Bar](/navigation-bar/).
- Om naar delen van dezelfde pagina te springen. Gebruik dan een inhoudsopgave met links naar ankers.
- Bij maar één of twee pagina's in een onderdeel.

## Gebruikspatronen

### Navigatie aan de zijkant

Een verticale lijst met links aan de zijkant van de inhoud. Op een smal scherm staat de navigatie boven of onder de inhoud.

### Huidige pagina

De link naar de pagina waar de gebruiker is, is gemarkeerd als huidige pagina.

### Links met en zonder icoon

Links kunnen een icoon hebben dat het onderdeel herkenbaar maakt. Gebruik iconen bij alle links of bij geen enkele link.

## Zo moet het niet

- Meer dan twee niveaus diep. Dat wordt onoverzichtelijk.
- Per pagina een andere volgorde van de links.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                      | Niveau | Wat betekent dit bij het gebruik                                                                                                                |
| :------------------------------------------------------------------- | :----- | :---------------------------------------------------------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)      | A      | De navigatie is een `nav`-landmark met een naam die verschilt van de hoofdnavigatie, bijvoorbeeld "Mijn omgeving". De links staan in een lijst. |
| [2.4.4 Linkdoel (in context)](https://nldesignsystem.nl/wcag/2.4.4/) | A      | Elke link beschrijft de pagina waar hij naartoe gaat.                                                                                           |
| [2.4.8 Locatie](https://nldesignsystem.nl/wcag/2.4.8/)               | AAA    | De huidige pagina is gemarkeerd met `aria-current="page"`.                                                                                      |
| [3.2.3 Consistente navigatie](https://nldesignsystem.nl/wcag/3.2.3/) | AA     | De navigatie staat op alle pagina's van het onderdeel op dezelfde plek en in dezelfde volgorde.                                                 |

## Gerelateerde componenten

- [Navigation Bar](/navigation-bar/): de hoofdnavigatie van de website.
- [Breadcrumb Navigation](/breadcrumb-navigation/): toont waar de pagina zich in de website bevindt.
