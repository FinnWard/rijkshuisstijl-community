<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om een actie uit te voeren op de huidige pagina, zoals een formulier verzenden, een venster openen of een bestand toevoegen.
- Om de belangrijkste vervolgstap op een pagina duidelijk te maken, bijvoorbeeld "Volgende stap" in een formulier.

## Wanneer niet gebruiken

- Om naar een andere pagina of website te gaan. Gebruik dan een [Link-component](/link/). Lijkt de link visueel op een knop, gebruik dan de Link Button.
- Voor een reeks keuzes waarvan de gebruiker er één selecteert. Gebruik dan een [Radio Group](/radio-group/).
- Als er al een primaire button op dezelfde plek staat. Gebruik per groep acties maximaal één primaire button.

## Gebruikspatronen

### Primaire actie

Gebruik de primaire button voor de belangrijkste actie op de pagina of in het formulier, zoals "Versturen" of "Volgende stap". Er staat er maar één van in een groep acties, zodat de gebruiker direct ziet wat de bedoelde vervolgstap is.

### Secundaire actie

Gebruik de secundaire button voor een alternatieve actie naast de primaire actie, zoals "Opslaan en later verder" of "Vorige stap".

### Subtiele actie

Gebruik de subtiele button voor acties die minder belangrijk zijn of vaak voorkomen, zoals "Wijzigen" in een overzicht of "Annuleren".

### Button met icoon

Een icoon kan de betekenis van de button ondersteunen. Zet het icoon voor of na de tekst. Een button met alleen een icoon gebruik je alleen als de betekenis algemeen bekend is, zoals een kruisje om te sluiten. Die button heeft dan wel een toegankelijke naam nodig.

### Groep met acties

Zet meerdere buttons die bij elkaar horen in een [Action Group](/action-group/). Zet de primaire actie als eerste.

## Zo moet het niet

- Een uitgeschakelde (disabled) button zonder uitleg. De gebruiker weet dan niet waarom de actie niet kan. Laat de button liever actief en toon na het klikken een foutmelding die uitlegt wat er nog moet gebeuren.
- Een link die eruitziet als een button maar een actie uitvoert, of een button die naar een andere pagina navigeert. Schermlezers en toetsenbordgebruikers verwachten dan ander gedrag.
- Vage labels zoals "Klik hier" of "OK". Beschrijf wat er gebeurt als de gebruiker op de button klikt.

## Inhoud en tekst

- Begin het label met een werkwoord: "Aanvraag versturen", "Document toevoegen".
- Houd het label kort, bij voorkeur 1 tot 3 woorden.
- Gebruik dezelfde tekst voor dezelfde actie op alle pagina's.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                                        | Niveau | Wat betekent dit bij het gebruik                                                                                                 |
| :------------------------------------------------------------------------------------- | :----- | :------------------------------------------------------------------------------------------------------------------------------- |
| [1.1.1 Niet-tekstuele content](https://nldesignsystem.nl/wcag/1.1.1/)                  | A      | Een button met alleen een icoon heeft een tekstalternatief, bijvoorbeeld met `aria-label`.                                       |
| [1.4.3 Contrast (minimum)](https://nldesignsystem.nl/wcag/1.4.3/)                      | AA     | De tekst op de button heeft voldoende contrast met de achtergrond. Pas de kleuren alleen aan via de design tokens van het thema. |
| [1.4.11 Contrast van niet-tekstuele content](https://nldesignsystem.nl/wcag/1.4.11/)   | AA     | De rand of achtergrond van de button en de focusstijl zijn goed te onderscheiden van de omgeving.                                |
| [2.1.1 Toetsenbord](https://nldesignsystem.nl/wcag/2.1.1/)                             | A      | De button is met het toetsenbord te bereiken en te activeren. Gebruik daarom het HTML `button`-element en geen `div`.            |
| [2.4.6 Koppen en labels](https://nldesignsystem.nl/wcag/2.4.6/)                        | AA     | Het label beschrijft duidelijk welke actie wordt uitgevoerd.                                                                     |
| [2.4.7 Focus zichtbaar](https://nldesignsystem.nl/wcag/2.4.7/)                         | AA     | De button heeft een zichtbare focusstijl. Haal die niet weg met eigen CSS.                                                       |
| [2.5.3 Label in naam](https://nldesignsystem.nl/wcag/2.5.3/)                           | A      | Gebruik je `aria-label`, laat die dan beginnen met de zichtbare tekst van de button, zodat spraakbesturing werkt.                |
| [2.5.8 Grootte van het aanwijsgebied (minimum)](https://nldesignsystem.nl/wcag/2.5.8/) | AA     | De button is minimaal 24 bij 24 pixels groot, of heeft genoeg ruimte om zich heen.                                               |
| [4.1.2 Naam, rol, waarde](https://nldesignsystem.nl/wcag/4.1.2/)                       | A      | De button heeft een toegankelijke naam. Gebruik `aria-pressed` of `aria-expanded` als de button een status aan of uit zet.       |

### Toetsenbord en schermlezer

| Toets             | Wat er gebeurt                      |
| :---------------- | :---------------------------------- |
| `Tab`             | Verplaatst de focus naar de button. |
| `Enter`, `Spatie` | Voert de actie van de button uit.   |

Een schermlezer leest het label voor, gevolgd door de rol "knop".

## Gerelateerde componenten

- [Link-component](/link/): om naar een andere pagina te navigeren.
- [Action Group](/action-group/): om meerdere buttons te groeperen.
- [Icon](/icon/): om een icoon in een button te tonen.
