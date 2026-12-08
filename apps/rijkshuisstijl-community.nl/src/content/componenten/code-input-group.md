<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om een korte code met een vaste lengte in te vullen, zoals een verificatiecode die per sms of e-mail is verstuurd.

## Wanneer niet gebruiken

- Voor andere gegevens met cijfers, zoals een telefoonnummer, postcode, BSN of bedrag. Gebruik dan een [Form Field Text Input](/form-field-text-input/).
- Voor een code waarvan de lengte kan verschillen.
- Voor een wachtwoord.

## Gebruikspatronen

### Verificatiecode met alleen cijfers

De meest gebruikte vorm: een code van bijvoorbeeld 6 cijfers. Op mobiele apparaten opent het numerieke toetsenbord.

### Code met letters en cijfers

Voor codes die ook letters bevatten. De invoer kan automatisch in hoofdletters worden gezet.

### Code met label en foutmelding

Zet een label boven de velden dat zegt welke code de gebruiker moet invullen en waar die te vinden is. Is de code onjuist, toon dan een foutmelding.

## Zo moet het niet

- Geen uitleg geven over waar de code vandaan komt. Vertel bijvoorbeeld "We hebben een code van 6 cijfers gestuurd naar 06-…".
- Een tijdslimiet zonder melding. Vertel hoe lang de code geldig is en bied een manier om een nieuwe code aan te vragen.

## Inhoud en tekst

- Vermeld in het label of de beschrijving hoeveel tekens de code heeft.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                                   | Niveau | Wat betekent dit bij het gebruik                                                                                |
| :-------------------------------------------------------------------------------- | :----- | :-------------------------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)                   | A      | De velden staan in een groep met één label. Elk veld heeft een eigen toegankelijke naam, zoals "Teken 1 van 6". |
| [1.3.5 Identificeer het doel van de input](https://nldesignsystem.nl/wcag/1.3.5/) | AA     | Gebruik `autocomplete="one-time-code"`, zodat de browser de code uit een sms kan voorstellen.                   |
| [2.1.1 Toetsenbord](https://nldesignsystem.nl/wcag/2.1.1/)                        | A      | De code is ook in te vullen door te plakken en zonder muis.                                                     |
| [2.2.1 Timing aanpasbaar](https://nldesignsystem.nl/wcag/2.2.1/)                  | A      | Verloopt de code, vertel dat dan vooraf en bied een manier om een nieuwe code aan te vragen.                    |
| [3.3.1 Foutidentificatie](https://nldesignsystem.nl/wcag/3.3.1/)                  | A      | Een onjuiste of onvolledige code geeft een foutmelding in tekst.                                                |
| [3.3.2 Labels of instructies](https://nldesignsystem.nl/wcag/3.3.2/)              | A      | Het label vertelt welke code de gebruiker invult en hoeveel tekens die heeft.                                   |

### Toetsenbord en schermlezer

| Toets       | Wat er gebeurt                                                  |
| :---------- | :-------------------------------------------------------------- |
| Teken typen | Vult het veld in en verplaatst de focus naar het volgende veld. |
| `Backspace` | Wist het teken en verplaatst de focus naar het vorige veld.     |
| Plakken     | Verdeelt een volledige code over alle velden.                   |

## Gerelateerde componenten

- [Form Field Text Input](/form-field-text-input/): voor andere korte invoer.
- [Form Field](/form-field/): voor label, beschrijving en foutmelding.
