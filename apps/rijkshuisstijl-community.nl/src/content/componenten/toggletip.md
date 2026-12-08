<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om een korte toelichting te geven bij een begrip of vraag, die de gebruiker zelf kan openen als hij die nodig heeft. Bijvoorbeeld "Wat is een toeslagpartner?".

## Wanneer niet gebruiken

- Voor informatie die iedereen nodig heeft om de vraag te beantwoorden. Zet die dan in de beschrijving van het [Form Field](/form-field/).
- Voor lange uitleg. Gebruik dan een [Accordion](/accordion/) of een aparte pagina.
- Voor links of formuliervelden in de toelichting.

## Gebruikspatronen

### Toelichting bij een begrip

Een kleine knop met een vraagteken of de tekst van het begrip opent de toelichting direct eronder. Nog een keer klikken sluit de toelichting.

## Zo moet het niet

- Een toelichting die alleen opent bij hover. Dan werkt hij niet op een touchscreen of met het toetsenbord.
- Meerdere toggletips in één zin.

## Inhoud en tekst

- Houd de toelichting kort: één tot drie zinnen.
- Geef de knop een naam die zegt waar de toelichting over gaat, zoals "Uitleg over toeslagpartner".

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                             | Niveau | Wat betekent dit bij het gebruik                                                                                                    |
| :-------------------------------------------------------------------------- | :----- | :---------------------------------------------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)             | A      | De toelichting staat direct na de knop in de code, zodat hij in de goede volgorde wordt voorgelezen.                                |
| [1.4.13 Content bij hover of focus](https://nldesignsystem.nl/wcag/1.4.13/) | AA     | De toelichting opent pas na een klik en blijft zichtbaar tot de gebruiker hem sluit.                                                |
| [2.1.1 Toetsenbord](https://nldesignsystem.nl/wcag/2.1.1/)                  | A      | De toelichting is met het toetsenbord te openen en te sluiten.                                                                      |
| [4.1.2 Naam, rol, waarde](https://nldesignsystem.nl/wcag/4.1.2/)            | A      | De knop heeft een toegankelijke naam en geeft door of de toelichting open is. De component gebruikt hiervoor het `details`-element. |

### Toetsenbord en schermlezer

| Toets             | Wat er gebeurt                    |
| :---------------- | :-------------------------------- |
| `Tab`             | Verplaatst de focus naar de knop. |
| `Enter`, `Spatie` | Opent of sluit de toelichting.    |

## Gerelateerde componenten

- [Accordion](/accordion/): voor langere uitleg.
- [Form Field](/form-field/): voor een beschrijving die altijd zichtbaar is.
