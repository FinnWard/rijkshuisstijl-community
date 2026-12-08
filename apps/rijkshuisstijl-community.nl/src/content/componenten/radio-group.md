<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om een groep [Radio Buttons](/radio-button/) die bij één vraag horen onder elkaar te zetten, met consistente ruimte ertussen.

## Wanneer niet gebruiken

- In een formulier waar de vraag een legend, uitleg of foutmelding nodig heeft. Gebruik dan de [Form Field Radio Group](/form-field-radio-group/).
- Als de gebruiker meer opties mag kiezen. Gebruik dan een [Checkbox Group](/checkbox-group/).

## Gebruikspatronen

### Groep radio buttons

De Radio Group regelt alleen de lay-out van de opties. Zet de groep altijd in een [Fieldset](/fieldset/) met een legend die de vraag stelt, of gebruik de Form Field Radio Group.

## Zo moet het niet

- Een Radio Group zonder vraag of legend.
- Radio buttons in verschillende groepen met dezelfde `name`. Dan horen ze bij elkaar, ook als ze los lijken te staan.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                 | Niveau | Wat betekent dit bij het gebruik                                                                      |
| :-------------------------------------------------------------- | :----- | :---------------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/) | A      | De groep staat in een fieldset met een legend. Alle radio buttons in de groep hebben dezelfde `name`. |
| [2.4.6 Koppen en labels](https://nldesignsystem.nl/wcag/2.4.6/) | AA     | De legend en de labels beschrijven duidelijk de vraag en de opties.                                   |

## Gerelateerde componenten

- [Form Field Radio Group](/form-field-radio-group/): de groep met vraag, beschrijving en foutmelding.
- [Radio Button](/radio-button/): de losse optie.
