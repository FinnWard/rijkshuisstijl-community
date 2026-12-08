<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Om naar een andere pagina, website of bestand te gaan.
- Om naar een ander deel van dezelfde pagina te gaan.

## Wanneer niet gebruiken

- Om een actie uit te voeren, zoals een formulier verzenden of een venster openen. Gebruik dan een [Button](/button/).
- Voor een lijst met losse links. Gebruik dan een [Link List](/link-list/).

## Gebruikspatronen

### Link in lopende tekst

Een link in een zin is onderstreept, zodat hij ook zonder kleur te herkennen is.

### Losse link

Een link die los staat, bijvoorbeeld onder een tekst. Hij heeft dezelfde stijl als een link in tekst.

### Link met icoon

Een icoon voor of na de tekst ondersteunt de betekenis, bijvoorbeeld een pijl voor "verder" of een icoon voor een download. Het icoon is decoratief.

### Link naar een bestand

Vermeld het bestandstype en de grootte in de tekst van de link: "Jaarverslag 2025 (PDF, 2 MB)".

## Zo moet het niet

- Linkteksten als "Klik hier" of "Lees meer". De tekst moet ook zonder de zin eromheen duidelijk zijn.
- Een link die in een nieuw venster opent zonder dat te vermelden.
- Een link die eruitziet als een button, voor een actie op de pagina.

## Inhoud en tekst

- Beschrijf waar de link naartoe gaat, bijvoorbeeld de titel van de pagina.
- Maak de linktekst niet langer dan nodig.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                          | Niveau | Wat betekent dit bij het gebruik                                                           |
| :----------------------------------------------------------------------- | :----- | :----------------------------------------------------------------------------------------- |
| [1.4.1 Gebruik van kleur](https://nldesignsystem.nl/wcag/1.4.1/)         | A      | Een link in tekst is niet alleen aan de kleur te herkennen, maar ook aan de onderstreping. |
| [1.4.3 Contrast (minimum)](https://nldesignsystem.nl/wcag/1.4.3/)        | AA     | De tekst van de link heeft genoeg contrast met de achtergrond.                             |
| [2.4.4 Linkdoel (in context)](https://nldesignsystem.nl/wcag/2.4.4/)     | A      | Het doel van de link is duidelijk uit de linktekst of de zin eromheen.                     |
| [2.4.7 Focus zichtbaar](https://nldesignsystem.nl/wcag/2.4.7/)           | AA     | De link heeft een duidelijke focusstijl.                                                   |
| [2.5.3 Label in naam](https://nldesignsystem.nl/wcag/2.5.3/)             | A      | Een eventueel `aria-label` begint met de zichtbare tekst van de link.                      |
| [3.2.4 Consistente identificatie](https://nldesignsystem.nl/wcag/3.2.4/) | AA     | Links naar dezelfde pagina hebben op de hele website dezelfde tekst.                       |
| [3.2.5 Verandering op verzoek](https://nldesignsystem.nl/wcag/3.2.5/)    | AAA    | Vermeld het als een link in een nieuw venster opent.                                       |

### Toetsenbord en schermlezer

| Toets   | Wat er gebeurt                    |
| :------ | :-------------------------------- |
| `Tab`   | Verplaatst de focus naar de link. |
| `Enter` | Opent de link.                    |

## Gerelateerde componenten

- [Button](/button/): voor een actie.
- [Link List](/link-list/): voor een lijst met links.
- [Icon](/icon/): voor een icoon bij de link.
