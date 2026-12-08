<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om formuliervelden te groeperen die bij één vraag horen, zoals een groep radio buttons of checkboxen.
- Om velden te groeperen die samen één onderwerp vormen, zoals de velden van een adres of een datum.

## Wanneer niet gebruiken

- Voor één losse vraag met één invoerveld. Gebruik dan een [Form Field](/form-field/).
- Om de hele pagina of het hele formulier in een fieldset te zetten.
- Alleen voor de visuele vormgeving, zoals een rand om velden heen.

## Gebruikspatronen

### Groep met legend

De legend stelt de vraag of beschrijft het onderwerp van de groep, zoals "Uw adres". Schermlezers lezen de legend voor bij het eerste veld in de groep.

### Uitgeschakelde groep

Een fieldset kan in zijn geheel worden uitgeschakeld (disabled). Alle velden erin zijn dan niet te gebruiken. Gebruik dit spaarzaam en leg uit waarom.

### Ongeldige groep

Markeer de fieldset als ongeldig als de groep als geheel niet goed is ingevuld, bijvoorbeeld als bij een verplichte radio group niets is gekozen. Toon dan een foutmelding bij de groep. Gebruik dit niet als maar één los veld in de groep fout is.

## Zo moet het niet

- Een fieldset zonder legend. De groep heeft dan geen naam.
- Een lange legend met uitleg. Zet uitleg in een beschrijving onder de legend.
- Fieldsets in fieldsets. Dit is lastig te begrijpen met een schermlezer.

## Inhoud en tekst

- Formuleer de legend als een vraag of een korte titel: "Hoe wilt u contact?" of "Uw adres".

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                                   | Niveau | Wat betekent dit bij het gebruik                                                  |
| :-------------------------------------------------------------------------------- | :----- | :-------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)                   | A      | Velden die bij elkaar horen staan in een `fieldset` met een `legend`.             |
| [1.3.5 Identificeer het doel van de input](https://nldesignsystem.nl/wcag/1.3.5/) | AA     | Geef bij een groep zoals een adres elk veld de juiste `autocomplete`-waarde.      |
| [2.4.6 Koppen en labels](https://nldesignsystem.nl/wcag/2.4.6/)                   | AA     | De legend beschrijft duidelijk waar de groep over gaat.                           |
| [3.3.1 Foutidentificatie](https://nldesignsystem.nl/wcag/3.3.1/)                  | A      | Een fout in de groep als geheel staat in tekst bij de groep.                      |
| [3.3.2 Labels of instructies](https://nldesignsystem.nl/wcag/3.3.2/)              | A      | De legend en een eventuele beschrijving vertellen wat de gebruiker moet invullen. |

## Gerelateerde componenten

- [Form Field Radio Group](/form-field-radio-group/) en [Form Field Checkbox Group](/form-field-checkbox-group/): gebruiken zelf al een fieldset.
- [Form Field](/form-field/): voor een losse vraag.
