<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Als een lange lijst, zoals zoekresultaten of nieuwsberichten, is verdeeld over meerdere genummerde pagina's.

## Wanneer niet gebruiken

- Als alle resultaten op één pagina passen.
- Voor de stappen van een formulier. Gebruik daar knoppen als "Volgende stap" en "Vorige stap".
- Voor een korte lijst die de gebruiker toch helemaal leest. Toon dan alles op één pagina.

## Gebruikspatronen

### Paginanummers met vorige en volgende

Links naar de vorige en volgende pagina, met daartussen de paginanummers. Bij veel pagina's worden niet alle nummers getoond, maar alleen de eerste, de laatste en de nummers rond de huidige pagina.

## Zo moet het niet

- Alleen pijlen zonder tekst voor "vorige" en "volgende".
- Na het kiezen van een pagina bovenaan de website beginnen in plaats van bij de lijst.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                                        | Niveau | Wat betekent dit bij het gebruik                                                             |
| :------------------------------------------------------------------------------------- | :----- | :------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)                        | A      | De paginering is een `nav`-landmark met een naam, zoals "Paginering".                        |
| [2.4.4 Linkdoel (in context)](https://nldesignsystem.nl/wcag/2.4.4/)                   | A      | Elke link heeft een naam als "Pagina 3" of "Volgende pagina", niet alleen een getal of pijl. |
| [2.4.8 Locatie](https://nldesignsystem.nl/wcag/2.4.8/)                                 | AAA    | De huidige pagina is gemarkeerd met `aria-current="page"`.                                   |
| [2.5.8 Grootte van het aanwijsgebied (minimum)](https://nldesignsystem.nl/wcag/2.5.8/) | AA     | De paginanummers zijn groot genoeg en hebben genoeg ruimte ertussen.                         |

## Gerelateerde componenten

- [Link-component](/link/): de links in de paginering.
- [Table](/table/): vaak de lijst die gepagineerd wordt.
