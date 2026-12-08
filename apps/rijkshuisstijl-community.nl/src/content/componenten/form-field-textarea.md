<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Voor een vraag in een formulier waarbij de gebruiker meerdere zinnen of regels tekst invult, zoals een toelichting, klacht of vraag.

## Wanneer niet gebruiken

- Voor één regel tekst, zoals een naam of adres. Gebruik dan een [Form Field Text Input](/form-field-text-input/).
- Als je het antwoord ook met gerichte vragen kunt krijgen. Gestructureerde vragen zijn makkelijker te beantwoorden en te verwerken.

## Gebruikspatronen

### Tekstvak met label

Een label boven het tekstvak vertelt wat de gebruiker invult. Maak het tekstvak ongeveer zo hoog als het verwachte antwoord.

### Tekstvak met beschrijving

Een beschrijving geeft uitleg over wat de gebruiker kan schrijven, of over het maximaal aantal tekens.

### Tekstvak met foutmelding

Is het tekstvak verplicht en leeg, of is de tekst te lang, dan staat er een foutmelding boven het tekstvak.

## Zo moet het niet

- Een heel klein tekstvak voor een lang antwoord.
- Een tekenlimiet zonder dat de gebruiker die ziet. Toon hoeveel tekens er nog over zijn.

## Inhoud en tekst

- Vertel in de beschrijving welke informatie nuttig is, bijvoorbeeld "Beschrijf wat er is gebeurd en wanneer".

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                      | Niveau | Wat betekent dit bij het gebruik                                                                                    |
| :------------------------------------------------------------------- | :----- | :------------------------------------------------------------------------------------------------------------------ |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)      | A      | Label, beschrijving en foutmelding zijn gekoppeld aan het tekstvak.                                                 |
| [1.4.4 Herschalen van tekst](https://nldesignsystem.nl/wcag/1.4.4/)  | AA     | Het tekstvak blijft bruikbaar als de tekst 200% groter is.                                                          |
| [3.3.1 Foutidentificatie](https://nldesignsystem.nl/wcag/3.3.1/)     | A      | Een fout staat in tekst bij het tekstvak.                                                                           |
| [3.3.2 Labels of instructies](https://nldesignsystem.nl/wcag/3.3.2/) | A      | Het tekstvak heeft een zichtbaar label. Een tekenlimiet wordt vooraf genoemd.                                       |
| [4.1.3 Statusberichten](https://nldesignsystem.nl/wcag/4.1.3/)       | AA     | Een teller met het aantal resterende tekens wordt niet bij elke toetsaanslag voorgelezen, maar is wel op te vragen. |

## Gerelateerde componenten

- [Text Area](/text-area/): het tekstvak zelf.
- [Form Field Text Input](/form-field-text-input/): voor één regel tekst.
