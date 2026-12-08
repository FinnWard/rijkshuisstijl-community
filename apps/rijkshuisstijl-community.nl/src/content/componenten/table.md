<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om gegevens te tonen die de gebruiker wil vergelijken over rijen en kolommen, zoals tarieven per jaar of resultaten per regio.

## Wanneer niet gebruiken

- Voor de lay-out van een pagina.
- Voor gegevens over één onderwerp als paren van eigenschap en waarde. Gebruik dan een [Data Summary](/data-summary/).
- Voor een eenvoudige opsomming. Gebruik dan een [Unordered List](/unordered-list/).

## Gebruikspatronen

### Tabel met kolomkoppen

Elke kolom heeft een kop die zegt wat er in de kolom staat.

### Tabel met bijschrift

Een bijschrift (caption) boven de tabel beschrijft waar de tabel over gaat.

### Tabel met totaalrij

Een footer onderaan de tabel toont bijvoorbeeld totalen.

### Sorteerbare kolommen

Een kolomkop kan een knop bevatten om de tabel op die kolom te sorteren. De kop laat zien of de kolom oplopend of aflopend gesorteerd is.

### Uitlijning

Lijn getallen rechts uit, zodat ze makkelijk te vergelijken zijn. Lijn tekst links uit.

## Zo moet het niet

- Lege cellen voor de lay-out of samengevoegde cellen die de structuur ingewikkeld maken.
- Een tabel die op een klein scherm buiten beeld valt zonder dat de gebruiker kan scrollen.
- Een tabel zonder kopcellen.

## Inhoud en tekst

- Gebruik korte, duidelijke kolomkoppen. Vermeld de eenheid in de kop, zoals "Bedrag (€)".

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                        | Niveau | Wat betekent dit bij het gebruik                                                                                               |
| :--------------------------------------------------------------------- | :----- | :----------------------------------------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)        | A      | Kopcellen zijn `th`-elementen met het juiste `scope`. Een bijschrift staat in `caption`.                                       |
| [1.3.2 Betekenisvolle volgorde](https://nldesignsystem.nl/wcag/1.3.2/) | A      | De gegevens staan in een logische volgorde als de tabel wordt voorgelezen.                                                     |
| [1.4.10 Reflow](https://nldesignsystem.nl/wcag/1.4.10/)                | AA     | Een brede tabel mag horizontaal scrollen, maar alleen de tabel zelf en niet de hele pagina.                                    |
| [2.1.1 Toetsenbord](https://nldesignsystem.nl/wcag/2.1.1/)             | A      | Een tabel die horizontaal scrollt is ook met het toetsenbord te scrollen. Sorteerknoppen zijn met het toetsenbord te bedienen. |
| [4.1.2 Naam, rol, waarde](https://nldesignsystem.nl/wcag/4.1.2/)       | A      | Een gesorteerde kolom heeft `aria-sort` met de richting van de sortering.                                                      |

## Gerelateerde componenten

- [Data Summary](/data-summary/): voor gegevens over één onderwerp.
- [Page Number Navigation](/page-number-navigation/): als de tabel over meerdere pagina's verdeeld is.
