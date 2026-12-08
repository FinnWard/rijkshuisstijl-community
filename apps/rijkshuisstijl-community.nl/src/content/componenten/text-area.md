<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om meerdere regels tekst in te vullen, zoals een toelichting of bericht.

## Wanneer niet gebruiken

- Voor één regel tekst. Gebruik dan een [Text Input](/text-input/).
- Zonder label. Gebruik in een formulier de [Form Field Textarea](/form-field-textarea/), die het label, de beschrijving en de foutmelding koppelt.

## Gebruikspatronen

### Tekstvak in een formulier

Gebruik de [Form Field Textarea](/form-field-textarea/).

### Verplicht tekstvak

Een verplicht tekstvak wordt als verplicht gemarkeerd voor hulpsoftware. Vermeld in het label welke velden niet verplicht zijn.

### Ongeldig tekstvak

Is de invoer niet goed, dan wordt het tekstvak als ongeldig gemarkeerd en staat er een foutmelding bij.

### Alleen-lezen en uitgeschakeld

Een alleen-lezen tekstvak toont tekst die de gebruiker niet kan aanpassen maar wel kan selecteren. Een uitgeschakeld tekstvak wordt niet meegestuurd met het formulier. Gebruik beide spaarzaam.

## Zo moet het niet

- De placeholder als label gebruiken.
- Het tekstvak niet laten meegroeien of niet laten vergroten, waardoor de gebruiker zijn tekst niet kan overzien.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                                      | Niveau | Wat betekent dit bij het gebruik                                           |
| :----------------------------------------------------------------------------------- | :----- | :------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)                      | A      | Het tekstvak heeft een gekoppeld label.                                    |
| [1.4.11 Contrast van niet-tekstuele content](https://nldesignsystem.nl/wcag/1.4.11/) | AA     | De rand van het tekstvak heeft genoeg contrast met de achtergrond.         |
| [3.3.2 Labels of instructies](https://nldesignsystem.nl/wcag/3.3.2/)                 | A      | Het tekstvak heeft een zichtbaar label.                                    |
| [4.1.2 Naam, rol, waarde](https://nldesignsystem.nl/wcag/4.1.2/)                     | A      | Verplicht en ongeldig worden doorgegeven met `required` en `aria-invalid`. |

## Gerelateerde componenten

- [Form Field Textarea](/form-field-textarea/): het tekstvak met label en foutmelding.
- [Text Input](/text-input/): voor één regel tekst.
