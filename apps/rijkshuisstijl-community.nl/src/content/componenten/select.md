<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om één optie te kiezen uit een lange lijst die de gebruiker kent, zoals een land of provincie, als er weinig ruimte is.

## Wanneer niet gebruiken

- Bij weinig opties (minder dan ongeveer 7). Gebruik dan radio buttons in een [Form Field Radio Group](/form-field-radio-group/).
- Als de gebruiker meer opties mag kiezen. Gebruik dan checkboxen.
- Om te navigeren of een actie uit te voeren.

## Gebruikspatronen

### Keuzelijst in een formulier

Gebruik in een formulier de [Form Field Select](/form-field-select/): die koppelt het label, de beschrijving en een foutmelding aan de keuzelijst.

### Keuzelijst met groepen

Groepeer opties met een groepskop (`optgroup`) als de lijst lang is en de opties in duidelijke groepen vallen.

## Zo moet het niet

- Een keuzelijst zonder label.
- De pagina laten veranderen zodra een optie gekozen is.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                      | Niveau | Wat betekent dit bij het gebruik                                            |
| :------------------------------------------------------------------- | :----- | :-------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)      | A      | De keuzelijst heeft een gekoppeld label. Gebruik het HTML-element `select`. |
| [2.1.1 Toetsenbord](https://nldesignsystem.nl/wcag/2.1.1/)           | A      | De keuzelijst is volledig met het toetsenbord te bedienen.                  |
| [3.2.2 Bij input](https://nldesignsystem.nl/wcag/3.2.2/)             | A      | Een keuze maken verandert de pagina niet zonder waarschuwing.               |
| [3.3.2 Labels of instructies](https://nldesignsystem.nl/wcag/3.3.2/) | A      | De keuzelijst heeft een zichtbaar label.                                    |

## Gerelateerde componenten

- [Form Field Select](/form-field-select/): de keuzelijst met label en foutmelding.
- [Radio Group](/radio-group/): voor weinig opties.
