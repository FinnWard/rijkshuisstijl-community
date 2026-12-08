<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om één regel tekst in te vullen, zoals een naam, e-mailadres of zoekterm.

## Wanneer niet gebruiken

- Voor meerdere regels tekst. Gebruik dan een [Text Area](/text-area/).
- Zonder label. Gebruik in een formulier de [Form Field Text Input](/form-field-text-input/), die het label, de beschrijving en de foutmelding koppelt.

## Gebruikspatronen

### Tekstveld in een formulier

Gebruik de [Form Field Text Input](/form-field-text-input/).

### Tekstveld met automatisch invullen

Geef het tekstveld een `autocomplete`-waarde voor persoonsgegevens, zodat de browser die kan invullen.

### Verplicht tekstveld

Een verplicht tekstveld wordt als verplicht gemarkeerd voor hulpsoftware. Vermeld in het label welke velden niet verplicht zijn.

### Ongeldig tekstveld

Is de invoer niet goed, dan wordt het tekstveld als ongeldig gemarkeerd en staat er een foutmelding bij.

### Alleen-lezen en uitgeschakeld

Een alleen-lezen tekstveld toont een waarde die de gebruiker niet kan aanpassen. Een uitgeschakeld tekstveld wordt niet meegestuurd. Gebruik beide spaarzaam.

## Zo moet het niet

- De placeholder als label gebruiken.
- `type="number"` gebruiken voor nummers die geen getal zijn, zoals een postcode of BSN. Gebruik `inputmode="numeric"`.

## Privacy

- Vraag alleen gegevens die echt nodig zijn.
- Gebruik voor gevoelige gegevens zoals een wachtwoord het type `password`, en zet `autocomplete` op de juiste waarde.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                                      | Niveau | Wat betekent dit bij het gebruik                                           |
| :----------------------------------------------------------------------------------- | :----- | :------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)                      | A      | Het tekstveld heeft een gekoppeld label.                                   |
| [1.3.5 Identificeer het doel van de input](https://nldesignsystem.nl/wcag/1.3.5/)    | AA     | Gebruik `autocomplete` voor persoonsgegevens.                              |
| [1.4.11 Contrast van niet-tekstuele content](https://nldesignsystem.nl/wcag/1.4.11/) | AA     | De rand van het tekstveld heeft genoeg contrast met de achtergrond.        |
| [3.3.2 Labels of instructies](https://nldesignsystem.nl/wcag/3.3.2/)                 | A      | Het tekstveld heeft een zichtbaar label.                                   |
| [4.1.2 Naam, rol, waarde](https://nldesignsystem.nl/wcag/4.1.2/)                     | A      | Verplicht en ongeldig worden doorgegeven met `required` en `aria-invalid`. |

## Gerelateerde componenten

- [Form Field Text Input](/form-field-text-input/): het tekstveld met label en foutmelding.
- [Text Area](/text-area/): voor meerdere regels tekst.
