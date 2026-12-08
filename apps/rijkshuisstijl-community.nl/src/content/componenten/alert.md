<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om de gebruiker te informeren over iets dat direct met de huidige taak te maken heeft, zoals een bevestiging na het versturen van een formulier.
- Om te waarschuwen voor iets dat de gebruiker moet weten voordat hij verdergaat.
- Om een fout te melden die het afronden van de taak tegenhoudt, bijvoorbeeld een samenvatting van fouten bovenaan een formulier.

## Wanneer niet gebruiken

- Voor een foutmelding bij één formulierveld. Gebruik dan de foutmelding van het [Form Field](/form-field/).
- Voor algemene informatie die niets met de taak te maken heeft, zoals een storing of een nieuwsbericht. Een Alert trekt dan onnodig de aandacht.
- Voor marketing of promotie.
- Als er al een Alert op de pagina staat. Te veel meldingen zorgen ervoor dat gebruikers ze negeren.

## Gebruikspatronen

### Informatief

Gebruik deze variant voor neutrale informatie die de gebruiker helpt, zoals "Je kunt je aanvraag later afmaken".

### Positief

Gebruik deze variant om te bevestigen dat een actie gelukt is, zoals "Je aanvraag is verstuurd".

### Waarschuwing

Gebruik deze variant als de gebruiker iets moet weten om problemen te voorkomen, zoals "Je sessie verloopt over 5 minuten".

### Negatief

Gebruik deze variant als er iets is misgegaan, zoals "Het formulier bevat 2 fouten". Leg uit wat er mis is en hoe de gebruiker het kan oplossen.

## Zo moet het niet

- De betekenis alleen met kleur of icoon aangeven. Zet de betekenis ook in de tekst, bijvoorbeeld in de kop: "Let op" of "Gelukt".
- Een melding die na een paar seconden vanzelf verdwijnt. Gebruikers die langzaam lezen of een schermlezer gebruiken, missen de melding dan.
- Een Alert ver van de plek waar de actie plaatsvond, bijvoorbeeld onderaan een lange pagina.

## Inhoud en tekst

- Begin met een korte, duidelijke kop die de kern van het bericht bevat.
- Vertel daarna wat de gebruiker moet of kan doen.
- Gebruik geen technische foutcodes zonder uitleg.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                       | Niveau | Wat betekent dit bij het gebruik                                                                                                                          |
| :-------------------------------------------------------------------- | :----- | :-------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [1.1.1 Niet-tekstuele content](https://nldesignsystem.nl/wcag/1.1.1/) | A      | Het icoon is decoratief; de betekenis staat ook in de tekst.                                                                                              |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)       | A      | Gebruik een heading met het juiste niveau als de Alert een kop heeft.                                                                                     |
| [1.4.1 Gebruik van kleur](https://nldesignsystem.nl/wcag/1.4.1/)      | A      | Het type melding (fout, waarschuwing, gelukt) blijkt niet alleen uit de kleur.                                                                            |
| [1.4.3 Contrast (minimum)](https://nldesignsystem.nl/wcag/1.4.3/)     | AA     | De tekst heeft voldoende contrast met de achtergrondkleur van de Alert.                                                                                   |
| [2.2.1 Timing aanpasbaar](https://nldesignsystem.nl/wcag/2.2.1/)      | A      | De Alert verdwijnt niet vanzelf na een tijd.                                                                                                              |
| [3.3.1 Foutidentificatie](https://nldesignsystem.nl/wcag/3.3.1/)      | A      | Bij een fout beschrijft de Alert in tekst wat er fout is.                                                                                                 |
| [4.1.3 Statusberichten](https://nldesignsystem.nl/wcag/4.1.3/)        | AA     | Verschijnt de Alert zonder dat de pagina opnieuw laadt, dan wordt de melding voorgelezen door een schermlezer. Gebruik `role="status"` of `role="alert"`. |

## Gerelateerde componenten

- [Form Field](/form-field/): voor een foutmelding bij één veld.
- [Icon](/icon/): de iconen die het type melding ondersteunen.
