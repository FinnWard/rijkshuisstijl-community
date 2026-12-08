<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Als een pagina veel informatie bevat die niet iedereen nodig heeft, zoals veelgestelde vragen of uitgebreide toelichtingen.
- Als gebruikers zelf kunnen bepalen welke onderwerpen ze willen lezen, en de onderwerpen los van elkaar te begrijpen zijn.

## Wanneer niet gebruiken

- Voor informatie die iedereen moet lezen. Verberg die niet, maar toon het direct als tekst met [Headings](/heading/).
- Om een lange pagina korter te maken als bezoekers de hele inhoud toch nodig hebben. Gebruikers missen dan informatie of moeten veel klikken.
- Voor één korte toelichting bij een begrip of formulierveld. Gebruik dan een [Toggletip](/toggletip/).
- Als stappen in een vaste volgorde doorlopen moeten worden. Gebruik dan een formulier met losse pagina's per stap.

## Gebruikspatronen

### Veelgestelde vragen

Elke vraag is de kop van een sectie, het antwoord staat in het uitklapbare deel. Formuleer de kop als de vraag die een bezoeker zelf zou stellen.

### Accordion met meerdere secties

Groepeer gerelateerde onderwerpen in één accordion. Alle secties zijn standaard dicht. Open een sectie alleen standaard als die voor de meeste bezoekers belangrijk is.

## Zo moet het niet

- Een accordion in een accordion. Dit is lastig te overzien en te bedienen.
- Belangrijke acties, zoals een verzendknop, verstoppen in een dichte sectie.
- Koppen zonder inhoud: als een sectie maar één zin bevat, is een accordion niet nodig.

## Inhoud en tekst

- Houd de kop van een sectie kort en beschrijvend. De kop moet duidelijk maken wat er in de sectie staat.
- Begin de koppen niet allemaal met hetzelfde woord, zodat gebruikers van een schermlezer ze makkelijk uit elkaar houden.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                  | Niveau | Wat betekent dit bij het gebruik                                                                       |
| :--------------------------------------------------------------- | :----- | :----------------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)  | A      | De kop van elke sectie is een echte heading met het juiste niveau in de koppenstructuur van de pagina. |
| [2.1.1 Toetsenbord](https://nldesignsystem.nl/wcag/2.1.1/)       | A      | Elke sectie is met het toetsenbord te openen en te sluiten.                                            |
| [2.4.6 Koppen en labels](https://nldesignsystem.nl/wcag/2.4.6/)  | AA     | De kop beschrijft de inhoud van de sectie.                                                             |
| [2.4.7 Focus zichtbaar](https://nldesignsystem.nl/wcag/2.4.7/)   | AA     | De knop van een sectie heeft een zichtbare focusstijl.                                                 |
| [4.1.2 Naam, rol, waarde](https://nldesignsystem.nl/wcag/4.1.2/) | A      | De knop geeft met `aria-expanded` door of de sectie open of dicht is. De component regelt dit zelf.    |

### Toetsenbord en schermlezer

| Toets             | Wat er gebeurt                                    |
| :---------------- | :------------------------------------------------ |
| `Tab`             | Verplaatst de focus naar de volgende sectie-knop. |
| `Enter`, `Spatie` | Opent of sluit de sectie die focus heeft.         |

Een schermlezer leest de kop voor, gevolgd door "knop, samengevouwen" of "knop, uitgevouwen".

## Gerelateerde componenten

- [Toggletip](/toggletip/): voor een korte toelichting bij een begrip.
- [Heading](/heading/): om informatie zichtbaar te structureren zonder iets te verbergen.
