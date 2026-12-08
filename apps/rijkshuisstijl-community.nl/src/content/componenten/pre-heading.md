<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om boven een kop een korte tekst te zetten die context geeft, zoals de categorie van een artikel ("Nieuwsbericht") of de stap in een formulier ("Stap 2 van 4").

## Wanneer niet gebruiken

- Als de tekst belangrijker is dan de kop. Zet het dan in de kop zelf.
- Voor een ondertitel onder de kop. Gebruik dan een [Paragraph](/paragraph/).
- Als losse tekst zonder kop eronder.

## Gebruikspatronen

### Pre-heading boven een kop

De pre-heading staat visueel boven de kop. In de code staat de kop eerst en volgt de pre-heading als gewone tekst. Zo komt een gebruiker die via koppen navigeert direct bij de kop uit, en telt de pre-heading niet als extra kop.

## Zo moet het niet

- De pre-heading als heading-element maken. Dan klopt de koppenstructuur niet meer.
- Lange teksten als pre-heading.

## Inhoud en tekst

- Houd de pre-heading kort: één tot drie woorden.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                        | Niveau | Wat betekent dit bij het gebruik                                                                                                                 |
| :--------------------------------------------------------------------- | :----- | :----------------------------------------------------------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)        | A      | De pre-heading is gewone tekst en geen kop. Alleen de kop zelf telt mee in de koppenstructuur.                                                   |
| [1.3.2 Betekenisvolle volgorde](https://nldesignsystem.nl/wcag/1.3.2/) | A      | De pre-heading wordt direct na de kop voorgelezen. Schrijf hem zo dat dit nog steeds logisch is, bijvoorbeeld "Nieuwsbericht" of "Stap 2 van 4". |

## Gerelateerde componenten

- [Heading](/heading/): de kop onder de pre-heading.
