<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om gegevens over één onderwerp als paren van eigenschap en waarde te tonen, zoals persoonsgegevens in een mijn-omgeving.
- Om de antwoorden van een formulier samen te vatten voordat de gebruiker het verstuurt, met de mogelijkheid om een antwoord te wijzigen.

## Wanneer niet gebruiken

- Om gegevens van meerdere onderwerpen te vergelijken. Gebruik dan een [Table](/table/).
- Voor een opsomming zonder waarden. Gebruik dan een [Unordered List](/unordered-list/).

## Gebruikspatronen

### Gegevens onder elkaar

De eigenschap staat boven de waarde. Dit werkt goed op smalle schermen en bij lange waarden.

### Gegevens in rijen

De eigenschap staat naast de waarde. Dit is overzichtelijk als de waarden kort zijn en er genoeg ruimte is.

### Gegevens met actie

Een actie bij elke rij, zoals "Wijzigen", laat de gebruiker een gegeven aanpassen. Gebruik dit in de samenvatting aan het eind van een formulier.

### Gegevens zonder actie

Zonder actie is de Data Summary alleen om te lezen, bijvoorbeeld voor gegevens die de gebruiker niet zelf kan aanpassen.

## Zo moet het niet

- Een actie met alleen het woord "Wijzigen" zonder te zeggen wat er gewijzigd wordt. Voeg verborgen tekst toe, zoals "Wijzigen naam", zodat de link ook los te begrijpen is.
- Lege waarden zonder uitleg. Toon bijvoorbeeld "Niet ingevuld".

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                                                | Niveau | Wat betekent dit bij het gebruik                                                                                           |
| :--------------------------------------------------------------------------------------------- | :----- | :------------------------------------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)                                | A      | De gegevens staan in een beschrijvingslijst (`dl`), zodat de koppeling tussen eigenschap en waarde behouden blijft.        |
| [1.4.10 Reflow](https://nldesignsystem.nl/wcag/1.4.10/)                                        | AA     | Op een smal scherm staan eigenschap en waarde onder elkaar.                                                                |
| [2.4.4 Linkdoel (in context)](https://nldesignsystem.nl/wcag/2.4.4/)                           | A      | Een actie zoals "Wijzigen" zegt ook wat er gewijzigd wordt, eventueel met visueel verborgen tekst.                         |
| [3.3.4 Foutpreventie (wettelijk, financieel, gegevens)](https://nldesignsystem.nl/wcag/3.3.4/) | AA     | Toon een samenvatting van de antwoorden voordat de gebruiker een aanvraag met juridische of financiële gevolgen verstuurt. |

## Gerelateerde componenten

- [Table](/table/): om gegevens van meerdere onderwerpen te vergelijken.
- [Link-component](/link/): voor de actie bij een gegeven.
