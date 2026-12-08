<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Voor een vraag in een formulier waarbij de gebruiker één optie kiest uit een lange lijst die de gebruiker kent, zoals een land of provincie.
- Als er weinig ruimte is op de pagina.

## Wanneer niet gebruiken

- Bij weinig opties (minder dan ongeveer 7). Gebruik dan een [Form Field Radio Group](/form-field-radio-group/), zodat de gebruiker alle opties direct ziet.
- Als de gebruiker meer opties mag kiezen. Gebruik dan een [Form Field Checkbox Group](/form-field-checkbox-group/).
- Om te navigeren naar een andere pagina.
- Voor een heel lange lijst, zoals alle straten. Gebruik dan een zoekveld met suggesties.

## Gebruikspatronen

### Keuzelijst

Het label staat boven de lijst. De eerste optie is een lege keuze, zoals "Kies een provincie", zodat de gebruiker bewust kiest.

### Keuzelijst met beschrijving

Een beschrijving tussen het label en de lijst geeft extra uitleg.

### Verplichte keuzelijst

Is de keuze verplicht en kiest de gebruiker niets, dan staat er een foutmelding boven de lijst.

### Uitgeschakelde keuzelijst

Gebruik dit alleen als het duidelijk is waarom de lijst niet te gebruiken is, bijvoorbeeld omdat eerst een andere vraag beantwoord moet worden.

## Zo moet het niet

- De keuze direct laten uitvoeren (zoals een andere pagina laden) zodra de gebruiker een optie kiest. Gebruik een aparte knop.
- Opties in een willekeurige volgorde. Zet ze alfabetisch of in een volgorde die de gebruiker verwacht.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                                   | Niveau | Wat betekent dit bij het gebruik                                              |
| :-------------------------------------------------------------------------------- | :----- | :---------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)                   | A      | Het label is gekoppeld aan de keuzelijst. Groepen opties staan in `optgroup`. |
| [1.3.5 Identificeer het doel van de input](https://nldesignsystem.nl/wcag/1.3.5/) | AA     | Gebruik `autocomplete`, bijvoorbeeld `country-name` voor een land.            |
| [3.2.2 Bij input](https://nldesignsystem.nl/wcag/3.2.2/)                          | A      | Het kiezen van een optie verandert de pagina niet zonder waarschuwing.        |
| [3.3.1 Foutidentificatie](https://nldesignsystem.nl/wcag/3.3.1/)                  | A      | Een fout wordt in tekst getoond bij de keuzelijst.                            |
| [3.3.2 Labels of instructies](https://nldesignsystem.nl/wcag/3.3.2/)              | A      | De keuzelijst heeft een zichtbaar label.                                      |

### Toetsenbord en schermlezer

| Toets             | Wat er gebeurt                                          |
| :---------------- | :------------------------------------------------------ |
| `Tab`             | Verplaatst de focus naar de keuzelijst.                 |
| Pijltjestoetsen   | Kiest de vorige of volgende optie.                      |
| `Spatie`, `Enter` | Opent de lijst met opties (afhankelijk van de browser). |
| Letter typen      | Springt naar de eerste optie met die letter.            |

## Gerelateerde componenten

- [Select](/select/): de keuzelijst zelf.
- [Form Field Radio Group](/form-field-radio-group/): voor weinig opties.
