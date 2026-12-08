<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Voor elke vraag in een formulier. Het Form Field zet het label, een beschrijving, een foutmelding en het invoerveld in een vaste volgorde bij elkaar.
- Als je een invoerveld wilt gebruiken waar nog geen kant-en-klaar formulierveld voor is, zoals een [Code Input Group](/code-input-group/) of [File Input](/file-input/).

## Wanneer niet gebruiken

- Als er al een specifiek formulierveld bestaat, zoals [Form Field Text Input](/form-field-text-input/) of [Form Field Select](/form-field-select/). Gebruik dan dat formulierveld; het regelt de koppelingen tussen label, beschrijving en foutmelding al.
- Voor een groep van opties bij één vraag. Gebruik dan een [Fieldset](/fieldset/), [Form Field Radio Group](/form-field-radio-group/) of [Form Field Checkbox Group](/form-field-checkbox-group/).

## Gebruikspatronen

### Formulierveld met label

Elk invoerveld heeft een zichtbaar label boven het veld.

### Formulierveld met beschrijving

Een beschrijving tussen het label en het veld geeft extra uitleg, zoals het verwachte formaat: "Bijvoorbeeld 1234 AB".

### Formulierveld met foutmelding

Is het veld niet goed ingevuld, dan staat de foutmelding boven het invoerveld en wordt het veld als ongeldig gemarkeerd.

## Zo moet het niet

- De uitleg alleen in de placeholder zetten. Die verdwijnt bij het typen en heeft vaak te weinig contrast.
- Een foutmelding die alleen zegt dat er iets fout is. Vertel hoe de gebruiker het kan oplossen.
- Fouten al tonen terwijl de gebruiker nog aan het typen is.

## Inhoud en tekst

- Het label is kort en beschrijft wat de gebruiker invult: "Postcode", niet "Vul hier uw postcode in".
- Markeer optionele velden met "(niet verplicht)" in plaats van verplichte velden met een sterretje.
- Schrijf foutmeldingen als een oplossing: "Vul een postcode in met 4 cijfers en 2 letters".

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                                   | Niveau | Wat betekent dit bij het gebruik                                                                                 |
| :-------------------------------------------------------------------------------- | :----- | :--------------------------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)                   | A      | Het label is gekoppeld aan het invoerveld. De beschrijving en foutmelding zijn gekoppeld met `aria-describedby`. |
| [1.3.5 Identificeer het doel van de input](https://nldesignsystem.nl/wcag/1.3.5/) | AA     | Velden met persoonsgegevens krijgen de juiste `autocomplete`-waarde.                                             |
| [2.4.6 Koppen en labels](https://nldesignsystem.nl/wcag/2.4.6/)                   | AA     | Het label beschrijft duidelijk welke informatie gevraagd wordt.                                                  |
| [3.3.1 Foutidentificatie](https://nldesignsystem.nl/wcag/3.3.1/)                  | A      | Een fout wordt in tekst beschreven bij het veld waar hij over gaat.                                              |
| [3.3.2 Labels of instructies](https://nldesignsystem.nl/wcag/3.3.2/)              | A      | Elk veld heeft een zichtbaar label; het verwachte formaat staat in de beschrijving.                              |
| [3.3.3 Foutsuggestie](https://nldesignsystem.nl/wcag/3.3.3/)                      | AA     | De foutmelding vertelt hoe de gebruiker de fout kan herstellen.                                                  |
| [3.3.7 Overbodige invoer](https://nldesignsystem.nl/wcag/3.3.7/)                  | A      | Vraag geen gegevens die de gebruiker eerder in hetzelfde proces al heeft gegeven.                                |

## Gerelateerde componenten

- [Form Field Text Input](/form-field-text-input/), [Form Field Textarea](/form-field-textarea/) en [Form Field Select](/form-field-select/): kant-en-klare formuliervelden.
- [Fieldset](/fieldset/): om velden te groeperen.
