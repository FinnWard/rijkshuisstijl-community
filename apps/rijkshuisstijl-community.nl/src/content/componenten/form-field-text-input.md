<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Voor een vraag in een formulier waarbij de gebruiker één regel tekst invult, zoals een naam, e-mailadres, postcode of telefoonnummer.

## Wanneer niet gebruiken

- Voor een langere tekst. Gebruik dan een [Form Field Textarea](/form-field-textarea/).
- Als de gebruiker uit een vaste lijst kiest. Gebruik dan een [Form Field Radio Group](/form-field-radio-group/) of [Form Field Select](/form-field-select/).
- Voor een verificatiecode. Gebruik dan een [Code Input Group](/code-input-group/).

## Gebruikspatronen

### Tekstveld met label

Een label boven het veld vertelt wat de gebruiker invult.

### Tekstveld met beschrijving

Een beschrijving tussen label en veld geeft uitleg, zoals het verwachte formaat.

### Tekstveld met foutmelding

Is het veld niet goed ingevuld, dan staat er een foutmelding boven het veld.

### Wachtwoord

Een tekstveld van het type wachtwoord verbergt de tekens. Bied de gebruiker de mogelijkheid het wachtwoord zichtbaar te maken.

### Alleen-lezen en uitgeschakeld

Een alleen-lezen veld toont een waarde die de gebruiker niet kan aanpassen, maar die wel wordt meegestuurd. Een uitgeschakeld veld wordt niet meegestuurd. Gebruik beide spaarzaam.

## Zo moet het niet

- De placeholder gebruiken als label of voor belangrijke uitleg.
- Een veld veel breder of smaller maken dan de verwachte invoer. De breedte geeft een hint over hoe lang het antwoord is.
- De invoer van de gebruiker beperken op een manier die hij niet ziet, zoals spaties weigeren in een IBAN.

## Inhoud en tekst

- Vraag alleen gegevens die echt nodig zijn.
- Geef een voorbeeld van het formaat in de beschrijving, niet in de placeholder.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                                      | Niveau | Wat betekent dit bij het gebruik                                                     |
| :----------------------------------------------------------------------------------- | :----- | :----------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)                      | A      | Label, beschrijving en foutmelding zijn gekoppeld aan het tekstveld.                 |
| [1.3.5 Identificeer het doel van de input](https://nldesignsystem.nl/wcag/1.3.5/)    | AA     | Gebruik `autocomplete` voor persoonsgegevens, zoals `email`, `postal-code` of `tel`. |
| [1.4.3 Contrast (minimum)](https://nldesignsystem.nl/wcag/1.4.3/)                    | AA     | De ingevulde tekst en een eventuele placeholder hebben genoeg contrast.              |
| [3.3.1 Foutidentificatie](https://nldesignsystem.nl/wcag/3.3.1/)                     | A      | Een fout staat in tekst bij het veld.                                                |
| [3.3.2 Labels of instructies](https://nldesignsystem.nl/wcag/3.3.2/)                 | A      | Het veld heeft een zichtbaar label en zo nodig een beschrijving van het formaat.     |
| [3.3.3 Foutsuggestie](https://nldesignsystem.nl/wcag/3.3.3/)                         | AA     | De foutmelding vertelt hoe de gebruiker de fout kan oplossen.                        |
| [3.3.8 Toegankelijke authenticatie (minimum)](https://nldesignsystem.nl/wcag/3.3.8/) | AA     | Sta plakken toe in wachtwoordvelden, zodat een wachtwoordmanager werkt.              |

## Gerelateerde componenten

- [Text Input](/text-input/): het tekstveld zelf.
- [Form Field Textarea](/form-field-textarea/): voor langere tekst.
- [Form Field](/form-field/): voor andere soorten invoer.
