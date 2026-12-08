<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

De Modal is nog niet beschikbaar in de Rijkshuisstijl Community. Deze richtlijnen beschrijven hoe je de component gebruikt zodra hij er is. Wil je helpen? Kijk dan in de [GitHub-repository](https://github.com/nl-design-system/rijkshuisstijl-community).

## Wanneer gebruiken

- Voor een korte taak of beslissing die de gebruiker eerst moet afronden voordat hij verder kan, zoals het bevestigen van een onomkeerbare actie: "Weet u zeker dat u uw aanvraag wilt intrekken?".

## Wanneer niet gebruiken

- Voor informatie die de gebruiker naast de pagina wil raadplegen. Gebruik dan een [Drawer](/drawer/).
- Voor een korte toelichting. Gebruik dan een [Toggletip](/toggletip/).
- Voor lange inhoud of een formulier met meerdere stappen. Gebruik dan een aparte pagina.
- Voor meldingen of reclame die de gebruiker niet zelf heeft opgevraagd.

## Gebruikspatronen

### Bevestiging van een actie

Een korte vraag met twee knoppen: de actie zelf ("Aanvraag intrekken") en een manier om terug te gaan ("Annuleren").

## Zo moet het niet

- Een modal die opent zonder dat de gebruiker erom vroeg.
- Een modal in een modal.
- Een modal zonder zichtbare sluitknop.

## Inhoud en tekst

- De kop stelt de vraag; de knoppen beschrijven de acties. Gebruik geen "Ja" en "Nee".

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                    | Niveau | Wat betekent dit bij het gebruik                                                                                                              |
| :----------------------------------------------------------------- | :----- | :-------------------------------------------------------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)    | A      | De modal is een dialoog met een kop als naam.                                                                                                 |
| [2.1.2 Geen toetsenbordval](https://nldesignsystem.nl/wcag/2.1.2/) | A      | De modal is altijd met het toetsenbord te sluiten, ook met `Escape`.                                                                          |
| [2.4.3 Focusvolgorde](https://nldesignsystem.nl/wcag/2.4.3/)       | A      | Bij openen gaat de focus naar de modal; zolang hij open is blijft de focus erin. Bij sluiten gaat de focus terug naar de knop die hem opende. |
| [4.1.2 Naam, rol, waarde](https://nldesignsystem.nl/wcag/4.1.2/)   | A      | De modal heeft de rol `dialog` en `aria-modal="true"`, of gebruikt het `dialog`-element met `showModal()`.                                    |

### Toetsenbord en schermlezer

| Toets    | Wat er gebeurt                                             |
| :------- | :--------------------------------------------------------- |
| `Tab`    | Verplaatst de focus naar het volgende element in de modal. |
| `Escape` | Sluit de modal.                                            |

## Gerelateerde componenten

- [Drawer](/drawer/): een paneel naast de pagina.
- [Alert](/alert/): voor een melding op de pagina zelf.
