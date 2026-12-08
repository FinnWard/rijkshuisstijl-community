<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Als één optie in een groep waarvan de gebruiker precies één optie kiest. Een radio button staat nooit alleen.

## Wanneer niet gebruiken

- Als de gebruiker meer opties mag kiezen. Gebruik dan een [Checkbox](/checkbox/).
- Als losse optie om iets aan of uit te zetten. Gebruik dan een [Checkbox](/checkbox/).
- Bij veel opties. Gebruik dan een [Form Field Select](/form-field-select/).

## Gebruikspatronen

### Radio buttons in een formulier

Gebruik de [Form Field Radio Group](/form-field-radio-group/): die zet de radio buttons met een vraag, beschrijving en foutmelding in een fieldset.

### Ongeldige keuze

Is er niets gekozen bij een verplichte vraag, dan worden de radio buttons als ongeldig getoond, samen met een foutmelding bij de groep.

## Zo moet het niet

- Een enkele radio button. Die is niet meer uit te zetten nadat hij gekozen is.
- Een radio button zonder label.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                                        | Niveau | Wat betekent dit bij het gebruik                                                                                    |
| :------------------------------------------------------------------------------------- | :----- | :------------------------------------------------------------------------------------------------------------------ |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)                        | A      | Elke radio button heeft een gekoppeld label. De groep staat in een fieldset met legend.                             |
| [1.4.11 Contrast van niet-tekstuele content](https://nldesignsystem.nl/wcag/1.4.11/)   | AA     | De rand en de gekozen stip hebben genoeg contrast met de achtergrond.                                               |
| [2.5.8 Grootte van het aanwijsgebied (minimum)](https://nldesignsystem.nl/wcag/2.5.8/) | AA     | Ook het label is klikbaar, zodat het aanwijsgebied groot genoeg is.                                                 |
| [4.1.2 Naam, rol, waarde](https://nldesignsystem.nl/wcag/4.1.2/)                       | A      | Hulpsoftware hoort welke optie gekozen is en hoeveel opties er zijn. Gebruik het HTML-element `input type="radio"`. |

### Toetsenbord en schermlezer

| Toets           | Wat er gebeurt                     |
| :-------------- | :--------------------------------- |
| `Tab`           | Verplaatst de focus naar de groep. |
| Pijltjestoetsen | Kiest de vorige of volgende optie. |
| `Spatie`        | Kiest de optie met focus.          |

## Gerelateerde componenten

- [Radio Group](/radio-group/) en [Form Field Radio Group](/form-field-radio-group/): voor een groep radio buttons.
- [Checkbox](/checkbox/): als meer opties gekozen mogen worden.
