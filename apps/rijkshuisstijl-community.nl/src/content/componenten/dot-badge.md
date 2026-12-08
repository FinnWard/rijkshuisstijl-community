<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om aan te geven dat er iets nieuws of ongelezens is, zonder het precieze aantal te noemen. Bijvoorbeeld bij een link naar de berichtenbox of bij een ongelezen bericht.

## Wanneer niet gebruiken

- Als het aantal belangrijk is. Gebruik dan een [Number Badge](/number-badge/).
- Voor een status die de gebruiker moet begrijpen om verder te kunnen, zoals een fout. Gebruik dan een [Alert](/alert/) of foutmelding.
- Als versiering. Een stip trekt de aandacht en moet een betekenis hebben.

## Gebruikspatronen

### Stip bij een link of icoon

Zet de stip bij een link, button of icoon, bijvoorbeeld bij "Berichten" in de navigatie. De stip heeft een tekst die alleen voor schermlezers zichtbaar is, zoals "Nieuwe berichten".

### Stip bij een bericht

Gebruik de stip in een [Message List](/message-list/) om ongelezen berichten te markeren.

## Zo moet het niet

- Een stip zonder tekstalternatief. Gebruikers van een schermlezer missen dan de informatie.
- Stippen bij veel items tegelijk. Dan valt geen enkele stip meer op.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                                      | Niveau | Wat betekent dit bij het gebruik                                                                           |
| :----------------------------------------------------------------------------------- | :----- | :--------------------------------------------------------------------------------------------------------- |
| [1.1.1 Niet-tekstuele content](https://nldesignsystem.nl/wcag/1.1.1/)                | A      | De stip heeft een tekstalternatief (label) dat zegt wat de stip betekent.                                  |
| [1.4.1 Gebruik van kleur](https://nldesignsystem.nl/wcag/1.4.1/)                     | A      | De betekenis wordt ook in tekst gegeven, bijvoorbeeld via het verborgen label of de tekst van het bericht. |
| [1.4.11 Contrast van niet-tekstuele content](https://nldesignsystem.nl/wcag/1.4.11/) | AA     | De stip heeft genoeg contrast met de achtergrond.                                                          |

## Gerelateerde componenten

- [Number Badge](/number-badge/): als het aantal belangrijk is.
- [Message List](/message-list/): toont ongelezen berichten met een stip.
