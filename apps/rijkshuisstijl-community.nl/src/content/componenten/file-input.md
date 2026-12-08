<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Als de gebruiker één of meer bestanden moet toevoegen, zoals een bewijsstuk, foto of document bij een aanvraag.

## Wanneer niet gebruiken

- Als de informatie ook in een formulierveld kan worden ingevuld. Vraag dan liever om de gegevens zelf dan om een document.
- Als de gebruiker het document al bij de organisatie heeft aangeleverd. Vraag niet twee keer om hetzelfde.

## Gebruikspatronen

### Bestanden toevoegen

De gebruiker kiest één of meer bestanden met de knop. De gekozen bestanden staan in een lijst onder de knop, met de mogelijkheid om een bestand weer te verwijderen.

### Bestanden met controle op type en grootte

Vertel vooraf welke bestandstypen zijn toegestaan en hoe groot een bestand mag zijn. Voldoet een bestand niet, dan toont de component een foutmelding bij dat bestand.

### Gekozen bestanden doorgeven

De gekozen bestanden worden doorgegeven aan het formulier of de applicatie, bijvoorbeeld om ze te uploaden of om ze later in een samenvatting te tonen. Bestanden die de gebruiker al eerder had gekozen, kunnen vooraf in de lijst staan.

## Zo moet het niet

- Pas na het versturen melden dat een bestand te groot is of het verkeerde type heeft.
- Een knop zonder uitleg over wat de gebruiker moet toevoegen.

## Inhoud en tekst

- Zeg in het label welk document de gebruiker toevoegt: "Kopie van uw huurcontract".
- Noem de toegestane bestandstypen en de maximale grootte, bijvoorbeeld "PDF of JPG, maximaal 10 MB".

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                      | Niveau | Wat betekent dit bij het gebruik                                                              |
| :------------------------------------------------------------------- | :----- | :-------------------------------------------------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/)      | A      | De knop heeft een label, en de lijst met bestanden is een echte lijst.                        |
| [2.1.1 Toetsenbord](https://nldesignsystem.nl/wcag/2.1.1/)           | A      | Bestanden zijn zonder slepen toe te voegen en te verwijderen, alleen met het toetsenbord.     |
| [3.3.1 Foutidentificatie](https://nldesignsystem.nl/wcag/3.3.1/)     | A      | Een fout bestand geeft een foutmelding in tekst met de naam van het bestand en wat er mis is. |
| [3.3.2 Labels of instructies](https://nldesignsystem.nl/wcag/3.3.2/) | A      | Vertel vooraf welke bestanden zijn toegestaan en hoe groot ze mogen zijn.                     |
| [4.1.3 Statusberichten](https://nldesignsystem.nl/wcag/4.1.3/)       | AA     | Meld aan gebruikers van een schermlezer dat een bestand is toegevoegd of verwijderd.          |

## Gerelateerde componenten

- [Form Field](/form-field/): voor label, beschrijving en foutmelding.
- [Button](/button/): de knop om bestanden te kiezen.
