<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Voor een vraag in een formulier waarbij de gebruiker precies één antwoord kiest uit een beperkt aantal opties, zoals "Hoe wilt u contact?".
- Als het belangrijk is dat de gebruiker alle opties in één keer ziet.

## Wanneer niet gebruiken

- Als de gebruiker meer antwoorden mag kiezen. Gebruik dan een [Form Field Checkbox Group](/form-field-checkbox-group/).
- Bij veel opties (meer dan ongeveer 7). Gebruik dan een [Form Field Select](/form-field-select/).
- Voor een ja/nee-vraag die ook als één checkbox kan, zoals een akkoordverklaring. Gebruik dan een [Checkbox](/checkbox/).

## Gebruikspatronen

### Vraag met één antwoord

De vraag staat als legend boven de opties. Elke optie is een radio button met een eigen label.

### Vraag met beschrijving

Een beschrijving onder de vraag geeft extra uitleg over de keuze.

### Vraag met foutmelding

Is de vraag verplicht en heeft de gebruiker niets gekozen, dan staat er een foutmelding boven de opties.

### Vraag met status

Een statusmelding onder de opties geeft extra feedback, bijvoorbeeld wat de gevolgen zijn van de keuze.

## Zo moet het niet

- Een optie standaard selecteren als dat de keuze van de gebruiker beïnvloedt.
- Opties die elkaar overlappen, zoals leeftijden "18-30" en "30-40".

## Inhoud en tekst

- Formuleer de legend als vraag.
- Zet de opties in een logische volgorde. Zet een optie als "Anders" of "Weet ik niet" als laatste.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                      | Niveau | Wat betekent dit bij het gebruik                                                                      |
| :------------------------------------------------------------------- | :----- | :---------------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)      | A      | De opties staan in een fieldset met de vraag als legend. Elke radio button heeft een gekoppeld label. |
| [2.1.1 Toetsenbord](https://nldesignsystem.nl/wcag/2.1.1/)           | A      | De opties zijn met de pijltjestoetsen te kiezen.                                                      |
| [3.3.1 Foutidentificatie](https://nldesignsystem.nl/wcag/3.3.1/)     | A      | Een fout wordt in tekst getoond bij de groep.                                                         |
| [3.3.2 Labels of instructies](https://nldesignsystem.nl/wcag/3.3.2/) | A      | De vraag en de labels van de opties zijn duidelijk.                                                   |
| [4.1.2 Naam, rol, waarde](https://nldesignsystem.nl/wcag/4.1.2/)     | A      | De groep is als ongeldig gemarkeerd als er een fout is.                                               |

### Toetsenbord en schermlezer

| Toets           | Wat er gebeurt                                               |
| :-------------- | :----------------------------------------------------------- |
| `Tab`           | Verplaatst de focus naar de gekozen optie in de groep.       |
| Pijltjestoetsen | Kiest de vorige of volgende optie in de groep.               |
| `Spatie`        | Kiest de optie die focus heeft, als die nog niet gekozen is. |

## Gerelateerde componenten

- [Radio Button](/radio-button/): de losse optie.
- [Radio Group](/radio-group/): alleen de lay-out van de opties.
- [Form Field Select](/form-field-select/): voor veel opties.
