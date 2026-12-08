<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om twee of meer [Buttons](/button/) of links die bij elkaar horen naast of onder elkaar te zetten, met consistente ruimte ertussen.
- Onderaan een formulier of stap, voor acties zoals "Volgende stap" en "Vorige stap".

## Wanneer niet gebruiken

- Voor één losse actie. Gebruik dan alleen een [Button](/button/) of [Link-component](/link/).
- Voor een lijst met links naar andere pagina's. Gebruik dan een [Link List](/link-list/).
- Om acties te groeperen die niets met elkaar te maken hebben.

## Gebruikspatronen

### Acties naast elkaar

De standaard: acties staan in een rij. Als er niet genoeg ruimte is, lopen de acties door op de volgende regel. Zet de primaire actie als eerste.

### Acties onder elkaar

Zet de acties onder elkaar als ze in een smalle ruimte staan, zoals in een zijbalk.

### Acties onder elkaar over de volle breedte

Op kleine schermen kun je de acties onder elkaar en over de hele breedte tonen. Dat maakt ze makkelijker aan te tikken.

## Zo moet het niet

- Meer dan één primaire button in dezelfde groep. De gebruiker weet dan niet wat de belangrijkste actie is.
- Een destructieve actie, zoals "Account verwijderen", direct naast een veelgebruikte actie zoals "Opslaan".
- Andere inhoud dan acties, zoals tekst of afbeeldingen, in de groep zetten.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                                        | Niveau | Wat betekent dit bij het gebruik                                                                     |
| :------------------------------------------------------------------------------------- | :----- | :--------------------------------------------------------------------------------------------------- |
| [1.3.2 Betekenisvolle volgorde](https://nldesignsystem.nl/wcag/1.3.2/)                 | A      | De volgorde in de code is dezelfde als de visuele volgorde. Draai acties niet om met CSS.            |
| [2.4.3 Focusvolgorde](https://nldesignsystem.nl/wcag/2.4.3/)                           | A      | Met `Tab` gaat de focus in een logische volgorde langs de acties: de belangrijkste actie eerst.      |
| [2.5.8 Grootte van het aanwijsgebied (minimum)](https://nldesignsystem.nl/wcag/2.5.8/) | AA     | Er is genoeg ruimte tussen de acties, zodat je niet per ongeluk op de verkeerde actie klikt of tikt. |
| [3.2.4 Consistente identificatie](https://nldesignsystem.nl/wcag/3.2.4/)               | AA     | Dezelfde acties staan op elke pagina op dezelfde plek en in dezelfde volgorde.                       |

## Gerelateerde componenten

- [Button](/button/): de acties in de groep.
- [Link-component](/link/): voor een navigatie-actie naast een button, zoals "Annuleren".
