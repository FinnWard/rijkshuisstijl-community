<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om een afbeelding, grafiek, schema of ander beeld te tonen met een bijschrift dat het beeld toelicht.
- Als het beeld een zelfstandig onderdeel is waar de tekst naar verwijst, bijvoorbeeld "zie figuur 2".

## Wanneer niet gebruiken

- Voor een afbeelding zonder bijschrift. Gebruik dan alleen een [Image](/image/).
- Voor een decoratieve afbeelding.
- Voor een citaat. Gebruik dan een [Blockquote](/blockquote/).

## Gebruikspatronen

### Afbeelding met bijschrift

Het bijschrift staat onder de afbeelding en geeft context, zoals wat er te zien is, wie de fotograaf is of wat de bron is.

## Zo moet het niet

- Het bijschrift als vervanging van de alternatieve tekst gebruiken. De alternatieve tekst beschrijft wat er te zien is; het bijschrift geeft extra context.
- Dezelfde tekst in de alternatieve tekst en in het bijschrift. Een schermlezer leest die dan twee keer voor.

## Inhoud en tekst

- Houd het bijschrift kort. Vermeld de bron als die niet van de eigen organisatie is.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                       | Niveau | Wat betekent dit bij het gebruik                                                                                                                                                                |
| :-------------------------------------------------------------------- | :----- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [1.1.1 Niet-tekstuele content](https://nldesignsystem.nl/wcag/1.1.1/) | A      | De afbeelding heeft een alternatieve tekst die de informatie in het beeld beschrijft. Een complexe grafiek heeft daarnaast een uitgebreide beschrijving, bijvoorbeeld in de tekst of een tabel. |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)       | A      | Het bijschrift is gekoppeld aan de afbeelding met `figure` en `figcaption`.                                                                                                                     |
| [1.4.5 Afbeeldingen van tekst](https://nldesignsystem.nl/wcag/1.4.5/) | AA     | Zet tekst niet in een afbeelding als het ook als gewone tekst kan.                                                                                                                              |

## Gerelateerde componenten

- [Image](/image/): voor een afbeelding zonder bijschrift.
- [Table](/table/): om de gegevens uit een grafiek ook als tabel te tonen.
