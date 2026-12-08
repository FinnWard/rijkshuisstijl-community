<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Voor een vraag in een formulier waarbij de gebruiker geen, één of meer antwoorden kan kiezen uit een lijst, zoals "Over welke onderwerpen wilt u berichten ontvangen?".

## Wanneer niet gebruiken

- Als de gebruiker precies één antwoord mag kiezen. Gebruik dan een [Form Field Radio Group](/form-field-radio-group/).
- Voor één akkoordverklaring. Gebruik dan een losse [Checkbox](/checkbox/) in een [Form Field](/form-field/).
- Voor een heel lange lijst met opties. Gebruik dan een [Expandable Checkbox Group](/expandable-checkbox-group/).

## Gebruikspatronen

### Vraag met meerdere antwoorden

De vraag staat als legend boven de opties. Elke optie is een checkbox met een eigen label.

### Vraag met beschrijving

Een beschrijving onder de vraag geeft extra uitleg, zoals "Kies alles wat van toepassing is".

### Vraag met foutmelding

Moet de gebruiker minstens één optie kiezen en heeft hij dat niet gedaan, dan staat er een foutmelding boven de opties.

### Vraag met status

Een statusmelding onder de opties geeft extra feedback, bijvoorbeeld dat de keuze is opgeslagen.

## Zo moet het niet

- Een vraag zonder te vermelden dat meer antwoorden mogelijk zijn.
- Een optie "Geen van deze" als checkbox die niet samenwerkt met de andere opties. Overweeg dan een andere vraagstelling.

## Inhoud en tekst

- Formuleer de legend als vraag.
- Houd de labels van de opties kort en gelijk van vorm.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                      | Niveau | Wat betekent dit bij het gebruik                                                                  |
| :------------------------------------------------------------------- | :----- | :------------------------------------------------------------------------------------------------ |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)      | A      | De opties staan in een fieldset met de vraag als legend. Elke checkbox heeft een gekoppeld label. |
| [3.3.1 Foutidentificatie](https://nldesignsystem.nl/wcag/3.3.1/)     | A      | Een fout wordt in tekst getoond bij de groep en is gekoppeld aan de groep.                        |
| [3.3.2 Labels of instructies](https://nldesignsystem.nl/wcag/3.3.2/) | A      | Vertel of de gebruiker één of meer opties kan kiezen.                                             |
| [3.3.3 Foutsuggestie](https://nldesignsystem.nl/wcag/3.3.3/)         | AA     | De foutmelding vertelt wat de gebruiker moet doen, zoals "Kies minstens één onderwerp".           |
| [4.1.2 Naam, rol, waarde](https://nldesignsystem.nl/wcag/4.1.2/)     | A      | De groep is als ongeldig gemarkeerd als er een fout is.                                           |

## Gerelateerde componenten

- [Checkbox](/checkbox/): de losse optie.
- [Checkbox Group](/checkbox-group/): alleen de lay-out van de opties.
- [Form Field Radio Group](/form-field-radio-group/): als maar één antwoord mag.
