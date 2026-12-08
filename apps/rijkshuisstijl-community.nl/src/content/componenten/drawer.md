<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om aanvullende informatie, filters of een menu te tonen in een paneel aan de rand van het scherm, zonder de huidige pagina te verlaten.
- Als de gebruiker na het gebruik van het paneel verder wil met de taak op de pagina.

## Wanneer niet gebruiken

- Voor inhoud die iedereen nodig heeft. Zet die gewoon op de pagina.
- Voor een korte toelichting. Gebruik dan een [Toggletip](/toggletip/).
- Voor een belangrijke beslissing of bevestiging waarbij de gebruiker niet verder mag zonder te kiezen. Gebruik dan een [Modal](/modal/).
- Voor een lang formulier of een volledige taak. Gebruik dan een aparte pagina.

## Gebruikspatronen

### Paneel aan de zijkant

Het paneel schuift in vanaf het begin of het einde van de regel (links of rechts in een taal die van links naar rechts loopt). Gebruik dit voor filters of een menu.

### Paneel aan de boven- of onderkant

Het paneel verschijnt aan de boven- of onderkant van het scherm. Gebruik dit op kleine schermen, bijvoorbeeld voor een menu of korte acties.

### Paneel met veel inhoud

Als de inhoud niet past, kan de gebruiker binnen het paneel scrollen. De rest van de pagina blijft op zijn plek.

## Zo moet het niet

- Een paneel zonder duidelijke manier om het te sluiten. Bied altijd een sluitknop.
- Het paneel openen zonder dat de gebruiker erom vraagt, bijvoorbeeld bij het laden van de pagina.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                    | Niveau | Wat betekent dit bij het gebruik                                                                              |
| :----------------------------------------------------------------- | :----- | :------------------------------------------------------------------------------------------------------------ |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)    | A      | Het paneel heeft een kop of naam, zodat duidelijk is waar het over gaat.                                      |
| [2.1.1 Toetsenbord](https://nldesignsystem.nl/wcag/2.1.1/)         | A      | Het paneel is met het toetsenbord te openen, te bedienen en te sluiten.                                       |
| [2.1.2 Geen toetsenbordval](https://nldesignsystem.nl/wcag/2.1.2/) | A      | De gebruiker kan met het toetsenbord het paneel weer verlaten.                                                |
| [2.4.3 Focusvolgorde](https://nldesignsystem.nl/wcag/2.4.3/)       | A      | Bij openen gaat de focus naar het paneel. Bij sluiten gaat de focus terug naar de knop die het paneel opende. |
| [1.4.10 Reflow](https://nldesignsystem.nl/wcag/1.4.10/)            | AA     | Op een smal scherm of bij inzoomen is alle inhoud van het paneel te zien, eventueel door te scrollen.         |

### Toetsenbord en schermlezer

| Toets    | Wat er gebeurt                                               |
| :------- | :----------------------------------------------------------- |
| `Tab`    | Verplaatst de focus naar het volgende element in het paneel. |
| `Escape` | Sluit het paneel (als het als dialoog wordt getoond).        |

## Gerelateerde componenten

- [Modal](/modal/): voor een taak die de gebruiker eerst moet afronden.
- [Toggletip](/toggletip/): voor een korte toelichting.
- [Button](/button/): om het paneel te openen en te sluiten.
