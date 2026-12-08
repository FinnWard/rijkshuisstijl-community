<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om informatie te tonen die beter met beeld dan met tekst over te brengen is, zoals een foto van een locatie of een illustratie van een proces.
- Om een tekst te ondersteunen en de pagina aantrekkelijker te maken.

## Wanneer niet gebruiken

- Voor tekst. Gebruik echte tekst in plaats van een afbeelding van tekst.
- Als er een bijschrift nodig is. Gebruik dan een [Figure](/figure/).
- Voor iconen of logo's. Gebruik dan een [Icon](/icon/) of [Logo](/logo/).

## Gebruikspatronen

### Afbeelding met informatie

De afbeelding geeft informatie die niet in de tekst staat. Beschrijf die informatie in de alternatieve tekst.

### Decoratieve afbeelding

De afbeelding is alleen sfeer en voegt geen informatie toe. Gebruik een lege alternatieve tekst, zodat een schermlezer hem overslaat.

## Zo moet het niet

- Een alternatieve tekst als "afbeelding" of de bestandsnaam.
- "Afbeelding van …" aan het begin van de alternatieve tekst. Een schermlezer zegt al dat het een afbeelding is.
- Belangrijke informatie die alleen in de afbeelding staat.

## Inhoud en tekst

- Beschrijf in de alternatieve tekst wat relevant is in de context van de pagina, niet alles wat er te zien is.
- Houd de alternatieve tekst kort, bij voorkeur één zin.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                       | Niveau | Wat betekent dit bij het gebruik                                                                                              |
| :-------------------------------------------------------------------- | :----- | :---------------------------------------------------------------------------------------------------------------------------- |
| [1.1.1 Niet-tekstuele content](https://nldesignsystem.nl/wcag/1.1.1/) | A      | Elke afbeelding heeft een `alt`-attribuut: een beschrijving bij informatieve afbeeldingen, leeg bij decoratieve afbeeldingen. |
| [1.4.5 Afbeeldingen van tekst](https://nldesignsystem.nl/wcag/1.4.5/) | AA     | Gebruik geen afbeeldingen van tekst, behalve voor logo's.                                                                     |
| [1.4.10 Reflow](https://nldesignsystem.nl/wcag/1.4.10/)               | AA     | De afbeelding schaalt mee met de breedte van het scherm.                                                                      |

## Gerelateerde componenten

- [Figure](/figure/): een afbeelding met bijschrift.
- [Hero](/hero/): een grote afbeelding bovenaan een pagina.
