<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Op een overzichtspagina om te linken naar een detailpagina, zoals een nieuwsartikel, vacature of zoekresultaat.
- Als de kaart een samenvatting geeft van de pagina waar hij naartoe linkt: titel, inleiding en eventueel een afbeelding.

## Wanneer niet gebruiken

- Als de kaart meerdere links of buttons moet bevatten. De hele kaart is al een link. Gebruik dan een [Card](/card/) of [Link List Card](/link-list-card/).
- Als de kaart nergens naartoe linkt. Gebruik dan een [Card](/card/).
- Voor één losse link in lopende tekst. Gebruik dan een [Link-component](/link/).

## Gebruikspatronen

### Standaard card

Een kaart met een afbeelding bovenaan, daaronder de kop en een korte beschrijving. Het hele vlak van de kaart is klikbaar.

### Afbeelding over de volle breedte

De afbeelding loopt door tot de randen van de kaart. Gebruik dit voor een meer visuele uitstraling, bijvoorbeeld op een homepage.

### Horizontale card

De afbeelding staat naast de tekst. Gebruik dit in lijsten, zoals zoekresultaten, waar je meer kaarten onder elkaar wilt tonen.

## Zo moet het niet

- De hele kaart in een link (`a`-element) zetten. Een schermlezer leest dan de hele inhoud voor als één lange link. De component legt een klikbaar vlak over de kaart en houdt de structuur van koppen en tekst intact.
- Een extra link of button in de kaart. Die is dan niet goed te bereiken, omdat de hele kaart al een link is.
- Een kaart zonder beschrijvende kop.

## Inhoud en tekst

- De kop is de titel van de pagina waar de kaart naartoe linkt.
- De beschrijving vat de inhoud van die pagina samen in één of twee zinnen.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                       | Niveau | Wat betekent dit bij het gebruik                                                                              |
| :-------------------------------------------------------------------- | :----- | :------------------------------------------------------------------------------------------------------------ |
| [1.1.1 Niet-tekstuele content](https://nldesignsystem.nl/wcag/1.1.1/) | A      | Is de afbeelding decoratief, gebruik dan een lege alternatieve tekst, zodat de schermlezer hem overslaat.     |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)       | A      | De kop is een echte heading. Gebruikers van een schermlezer kunnen de kaarten via koppen en via links vinden. |
| [2.4.4 Linkdoel (in context)](https://nldesignsystem.nl/wcag/2.4.4/)  | A      | De naam van de link beschrijft waar de link naartoe gaat. Gebruik hiervoor de kop of een duidelijke `title`.  |
| [2.4.7 Focus zichtbaar](https://nldesignsystem.nl/wcag/2.4.7/)        | AA     | De hele kaart toont een duidelijke focusstijl als de link focus heeft.                                        |
| [2.5.3 Label in naam](https://nldesignsystem.nl/wcag/2.5.3/)          | A      | De toegankelijke naam van de link bevat de zichtbare kop, zodat spraakbesturing werkt.                        |

### Toetsenbord en schermlezer

| Toets   | Wat er gebeurt                                |
| :------ | :-------------------------------------------- |
| `Tab`   | Verplaatst de focus naar de link in de kaart. |
| `Enter` | Opent de pagina waar de kaart naartoe linkt.  |

## Gerelateerde componenten

- [Card](/card/): een kaart die zelf geen link is.
- [Link List Card](/link-list-card/): een kaart met meerdere links.
