<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Als een groep checkboxen veel opties heeft, maar de meeste gebruikers kiezen uit de eerste paar opties. De rest van de opties staat achter een knop "Toon meer".
- Bij filters in een zoekpagina, waar een lange lijst met categorieën de pagina onoverzichtelijk maakt.

## Wanneer niet gebruiken

- Bij een korte lijst met opties (minder dan ongeveer 7). Toon dan alle opties met een [Checkbox Group](/checkbox-group/).
- Als alle opties ongeveer even belangrijk zijn en de gebruiker ze allemaal moet zien om te kunnen kiezen.
- Voor een heel lange lijst, zoals alle gemeenten. Gebruik dan een zoekveld met suggesties.

## Gebruikspatronen

### Ingeklapte groep

De eerste opties zijn zichtbaar. Met een knop klapt de gebruiker de rest van de opties uit.

### Uitgeklapte groep

Staat een verborgen optie aangevinkt, toon de groep dan uitgeklapt, zodat de gebruiker ziet welke opties gekozen zijn.

## Zo moet het niet

- De meest gekozen opties verbergen. Zet de belangrijkste opties bovenaan.
- Een knoptekst als "Meer" zonder context. Gebruik bijvoorbeeld "Toon nog 8 categorieën".

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                  | Niveau | Wat betekent dit bij het gebruik                                                                             |
| :--------------------------------------------------------------- | :----- | :----------------------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)  | A      | Alle opties, ook de verborgen, horen bij dezelfde groep met een legend.                                      |
| [2.1.1 Toetsenbord](https://nldesignsystem.nl/wcag/2.1.1/)       | A      | De knop om meer opties te tonen is met het toetsenbord te bedienen.                                          |
| [2.4.6 Koppen en labels](https://nldesignsystem.nl/wcag/2.4.6/)  | AA     | De tekst van de knop zegt wat er gebeurt als je erop klikt.                                                  |
| [4.1.2 Naam, rol, waarde](https://nldesignsystem.nl/wcag/4.1.2/) | A      | Hulpsoftware hoort of de extra opties zijn uitgeklapt. De component gebruikt hiervoor het `details`-element. |

### Toetsenbord en schermlezer

| Toets             | Wat er gebeurt                                         |
| :---------------- | :----------------------------------------------------- |
| `Tab`             | Verplaatst de focus naar de volgende checkbox of knop. |
| `Enter`, `Spatie` | Klapt de extra opties uit of in.                       |

## Gerelateerde componenten

- [Checkbox Group](/checkbox-group/): voor een korte lijst met opties.
- [Form Field Checkbox Group](/form-field-checkbox-group/): met vraag, beschrijving en foutmelding.
