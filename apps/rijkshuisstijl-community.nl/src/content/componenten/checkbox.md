<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om de gebruiker één of meer opties te laten kiezen uit een lijst, waarbij de opties los van elkaar staan.
- Om de gebruiker iets te laten bevestigen, zoals "Ik ga akkoord met de voorwaarden".

## Wanneer niet gebruiken

- Als de gebruiker precies één optie mag kiezen. Gebruik dan een [Radio Group](/radio-group/).
- Voor een instelling die direct wordt uitgevoerd, zoals het aanzetten van meldingen. Gebruik dan een schakelaar (switch).
- Voor een lange lijst met opties. Gebruik dan een [Expandable Checkbox Group](/expandable-checkbox-group/) of een zoekfunctie.

## Gebruikspatronen

### Losse checkbox

Eén checkbox met een label, bijvoorbeeld om akkoord te gaan of om een keuze aan te zetten. Gebruik een [Form Field](/form-field/) zodat er ook een beschrijving of foutmelding bij kan.

### Meerdere checkboxen

Gebruik een [Form Field Checkbox Group](/form-field-checkbox-group/) als de gebruiker uit meerdere opties kan kiezen. De vraag staat dan als legend boven de opties.

### Gedeeltelijk geselecteerd

Een checkbox kan gedeeltelijk geselecteerd zijn (indeterminate), bijvoorbeeld als een checkbox "Alles selecteren" bovenaan een lijst staat en maar een deel van de items is aangevinkt.

## Zo moet het niet

- Opties die elkaar beïnvloeden: het aanvinken van de ene checkbox mag een andere niet uitzetten.
- Negatief geformuleerde opties, zoals "Geen meldingen ontvangen". Gebruik "Meldingen ontvangen".
- Een uitleg alleen in een tooltip. Zet uitleg in een beschrijving onder het label.
- Een label dat wordt afgekapt. Laat lange labels doorlopen op een volgende regel.

## Inhoud en tekst

- Begin labels met een hoofdletter en eindig zonder punt als het geen hele zin is.
- Zet de opties in een logische volgorde, bijvoorbeeld alfabetisch of op volgorde van hoe vaak ze worden gekozen.
- Gebruik bij akkoordverklaringen de ik-vorm: "Ik ga akkoord met de voorwaarden".

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                                        | Niveau | Wat betekent dit bij het gebruik                                                                    |
| :------------------------------------------------------------------------------------- | :----- | :-------------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)                        | A      | Elke checkbox heeft een gekoppeld label. Een groep checkboxen staat in een fieldset met een legend. |
| [1.4.11 Contrast van niet-tekstuele content](https://nldesignsystem.nl/wcag/1.4.11/)   | AA     | De rand van de checkbox en het vinkje hebben genoeg contrast met de achtergrond.                    |
| [2.1.1 Toetsenbord](https://nldesignsystem.nl/wcag/2.1.1/)                             | A      | De checkbox is met het toetsenbord te bedienen.                                                     |
| [2.5.8 Grootte van het aanwijsgebied (minimum)](https://nldesignsystem.nl/wcag/2.5.8/) | AA     | Ook het label is klikbaar, zodat het aanwijsgebied groot genoeg is.                                 |
| [3.3.1 Foutidentificatie](https://nldesignsystem.nl/wcag/3.3.1/)                       | A      | Is de checkbox verplicht en niet aangevinkt, toon dan een foutmelding in tekst.                     |
| [3.3.2 Labels of instructies](https://nldesignsystem.nl/wcag/3.3.2/)                   | A      | Elke checkbox heeft een zichtbaar label dat beschrijft wat de keuze betekent.                       |
| [4.1.2 Naam, rol, waarde](https://nldesignsystem.nl/wcag/4.1.2/)                       | A      | De status (aangevinkt, niet aangevinkt of gedeeltelijk) wordt doorgegeven aan hulpsoftware.         |

### Toetsenbord en schermlezer

| Toets    | Wat er gebeurt                        |
| :------- | :------------------------------------ |
| `Tab`    | Verplaatst de focus naar de checkbox. |
| `Spatie` | Zet het vinkje aan of uit.            |

## Gerelateerde componenten

- [Checkbox Group](/checkbox-group/) en [Form Field Checkbox Group](/form-field-checkbox-group/): voor meerdere checkboxen.
- [Radio Button](/radio-button/): als de gebruiker maar één optie mag kiezen.
- [Form Field](/form-field/): voor label, beschrijving en foutmelding.
