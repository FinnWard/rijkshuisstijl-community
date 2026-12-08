<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om meerdere [Checkboxen](/checkbox/) die bij één vraag horen onder elkaar te zetten, met consistente ruimte ertussen.

## Wanneer niet gebruiken

- In een formulier waar de groep een vraag, uitleg of foutmelding nodig heeft. Gebruik dan de [Form Field Checkbox Group](/form-field-checkbox-group/); die zet de groep in een fieldset met legend.
- Als de gebruiker maar één optie mag kiezen. Gebruik dan een [Radio Group](/radio-group/).

## Gebruikspatronen

### Groep checkboxen

De Checkbox Group regelt alleen de lay-out van de opties. Zet de groep altijd in een [Fieldset](/fieldset/) met een legend die de vraag stelt, of gebruik de Form Field Checkbox Group.

## Zo moet het niet

- Een Checkbox Group zonder vraag of legend. Gebruikers van een schermlezer horen dan niet waar de opties bij horen.
- Checkboxen naast elkaar zetten. Onder elkaar zijn ze makkelijker te lezen en te vergelijken.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                      | Niveau | Wat betekent dit bij het gebruik                                                                   |
| :------------------------------------------------------------------- | :----- | :------------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)      | A      | De groep staat in een fieldset met een legend, zodat duidelijk is welke vraag bij de opties hoort. |
| [2.4.6 Koppen en labels](https://nldesignsystem.nl/wcag/2.4.6/)      | AA     | De legend en de labels beschrijven duidelijk de vraag en de opties.                                |
| [3.3.2 Labels of instructies](https://nldesignsystem.nl/wcag/3.3.2/) | A      | Vertel in de legend of beschrijving of de gebruiker één of meer opties mag kiezen.                 |

## Gerelateerde componenten

- [Form Field Checkbox Group](/form-field-checkbox-group/): de groep met vraag, beschrijving en foutmelding.
- [Expandable Checkbox Group](/expandable-checkbox-group/): voor een lange lijst met opties.
- [Checkbox](/checkbox/): een losse checkbox.
