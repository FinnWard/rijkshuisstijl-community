<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Componenten

**Direct aan de slag met [CSS](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md) | [React](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md) | [Angular](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-angular/README.md) | [Web Components](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/web-components/README.md) | [Twig](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-twig/README.md)**

---

**Het toepassen van design-elementen uit dit project is strikt verboden voor organisaties die geen deel uitmaken van de
centrale overheid van Nederland.**

Dit project maakt deel uit van een samenwerkingsverband om [NL Design System](https://nldesignsystem.nl)-componenten
te gebruiken voor projecten die moeten voldoen aan de Rijkshuisstijl. Organisaties van de centrale overheid van
Nederland (bijvoorbeeld: [Belastingdienst](https://www.belastingdienst.nl/), [DUO](https://www.duo.nl), [Logius](http://logius.nl), [SVB](https://www.svb.nl/))
en degenen die door hen zijn ingehuurd voor het ontwikkelen van websites en apps, kunnen via dit project samenwerken.

## Documentatie

De documentatie staat op twee plekken, elk voor een eigen doelgroep:

- **[rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/)**: richtlijnen per component, voor iedereen. Wanneer gebruik je de component, wanneer niet, welke patronen zijn er en welke WCAG-succescriteria gelden bij het gebruik.
- **[Storybook](https://rijkshuisstijl-community.vercel.app/)**: documentatie voor developers. Installatie, codevoorbeelden per gebruikspatroon, anatomie, toegankelijkheid in de code en de API. De Angular-componenten hebben een [eigen Storybook](https://rijkshuisstijl-community-storybook-angular.vercel.app/).

Wil je documentatie schrijven of aanpassen? Lees dan [CONTRIBUTING.md](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/CONTRIBUTING.md).

## Voordat je begint

### Node

In dit project wordt Node.js versie **_24_** gebruikt. Dit project bevat een [.nvmrc](.nvmrc) bestand en helpt je met het
installeren van de juiste versie met behulp van `nvm`.

- Als je nvm nog niet hebt, [installeer `nvm`](https://github.com/nvm-sh/nvm#install--update-script).

Zodra je `nvm` hebt geïnstalleerd, run je het commando:

```bash
nvm use
```

Als je de juiste versie nog niet hebt, wordt gevraagd om deze te installeren door middel van `nvm install`. Als de
juiste versie al is geïnstalleerd, of nadat hij is geïnstalleerd, wordt hij ingesteld als de huidige versie.

### CSS

De packages bevatten gebouwde CSS in de map `dist`. Je hebt dus geen Sass nodig om de componenten te gebruiken. De React-componenten laden hun eigen CSS; bij de andere packages importeer je de CSS zelf.

## Aan de slag

De componenten van de Rijkshuisstijl Community zijn te gebruiken met en zonder framework. Bekijk de README van elke package voor informatie over implementatie.

| Package                                                                                                                                      | Doel                                                                                                                                                                                                                   |
| :------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [components-css](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-css/library-css/README.md)       | CSS voor alle componenten, voor HTML zonder framework. Elke component is ook een los package.                                                                                                                          |
| [components-react](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md) | React-componenten. De CSS zit erin. Elke component is ook een los package.                                                                                                                                             |
| [components-angular](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-angular/README.md)           | Angular-componenten. Gebruik daarbij `components-css` voor de styling.                                                                                                                                                 |
| [web-components](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/web-components/README.md)                   | Web Components voor elk framework.                                                                                                                                                                                     |
| [components-twig](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-twig/README.md)                 | Twig-templates voor PHP-projecten.                                                                                                                                                                                     |
| [design-tokens](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/proprietary/design-tokens/README.md)                  | De design tokens en thema's van de huisstijl, als CSS-variabelen. Nodig voor alle componenten.                                                                                                                         |
| [assets](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/proprietary/assets/README.md)                                | Iconen en andere beeldelementen.                                                                                                                                                                                       |
| [font](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/font/README.md)                                       | Een open source alternatief voor de officiële Rijkshuisstijl-fonts, voor situaties waarin je geen toestemming hebt om die te gebruiken. Ook staat hier hoe je de officiële fonts gebruikt als je wel toestemming hebt. |

## Licentie

Dit project bevat zowel eigen als vrije en open-source software die wordt gelicentieerd onder
de [European Union Public License (EUPL) v1.2](LICENSE.md).

Lees de [NOTICE file](NOTICE.md) voor informatie over eigen assets in deze repository.

### Logo en stijlgids

Copyright geldt voor het Rijkshuisstijl-logo en merkidentiteit. Gebruik hiervan is strikt verboden, behalve voor het
ontwikkelen van websites en apps voor de Rijksoverheid.

### Fonts

[De lettertypen voor de Rijkshuisstijl](https://www.rijkshuisstijl.nl/basiselementen/basiselementen-online/webfonts)
zijn [speciaal ontworpen voor de Rijksoverheid](https://www.rijkshuisstijl.nl/basiselementen/documenten/verzamelingen-afbeeldingen/2014/06/01/achtergrondartikel-rijkshuisstijl-webfonts)
en zijn niet open source. Gebruik zolang je geen toestemming hebt systeemlettertypen zoals Arial, Verdana of Times New Roman of het [@rijkshuisstijl-community/font](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/font/README.md).

#### Open source varianten

Gebruik tijdens ontwikkeling placeholder varianten voor assets die een licentie vereisen, zoals logo’s, lettertypen en
iconen.

**_Lettertypen_**

Bekijk de [packages/font/README.md](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/font/README.md) voor de meerdere manieren om de lettertypen te installeren voor jouw project.

**_Logo_**

Omdat buiten officiële Rijksoverheids-media het logo van de Rijksoverheid niet mag worden gebruikt, gebruikt dit project standaard het icoon met id `nederland-map`, met een witte achtergrond.

**_Icons_**

Binnen dit project zijn de iconen standaard afkomstig uit de open source [Tabler Icons](https://tabler.io/icons) icon set of handmatig geïmplementeerd door contributors van de Rijkshuisstijl Community. Er kunnen eigen iconen worden toegevoegd aan de standaard icon set, zie hiervoor instructies op de [storybook pagina van de Icon component](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-icon--docs).

## Toestemming

Wanneer je een website voor de Nederlandse overheid ontwikkelt, kun je toestemming aanvragen
door [contact op te nemen met het Ministerie van Algemene Zaken](https://www.rijkshuisstijl.nl/contact).

## Gedragscode

We beloven op een manier te handelen die bijdraagt aan een open, gastvrije, diverse, inclusieve en gezonde gemeenschap.
Lees
onze [gedragscode](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/CODE_OF_CONDUCT.nl.md)
als je dat nog niet hebt gedaan.

## Ontwikkeling

Dit project is gebaseerd op de NL Design System-template en kan worden gebruikt door Rijksoverheidsorganisaties die het
NL Design System willen gebruiken en willen samenwerken aan extra componenten, een gedeeld thema en storybook-sjablonen.

### NodeJS en pnpm

We gebruiken NodeJS om onze JavaScript-pakketten te beheren. Controleer in je terminal met `node -v` of je NodeJS hebt
geïnstalleerd. Installeer NodeJS anders via [nodejs.org](https://nodejs.org/en).

NodeJS bevat `npm`, maar we gebruiken `pnpm` voor stabiele pakketresolutie. Controleer of je `pnpm` hebt door `pnpm -v`
te typen. Installeer het met `npm install -g pnpm` als dat niet zo is.

### Handige commando's

Alle commando’s worden uitgevoerd vanuit de root van het project, in een terminal:

| Commando                   | Wat het doet                                                                                |
| :------------------------- | :------------------------------------------------------------------------------------------ |
| `pnpm install`             | Installeert de dependencies.                                                                |
| `pnpm run storybook`       | Start de Storybooks: React op `localhost:6006` en Angular op `localhost:6008`.              |
| `pnpm run storybook:react` | Start alleen de React-Storybook op `localhost:6006`. Draai eerst eenmalig `pnpm run build`. |
| `pnpm run start:website`   | Start de website rijkshuisstijl-community.nl lokaal.                                        |
| `pnpm run build`           | Bouwt alle packages, de Storybooks en de website naar hun eigen `dist`-map.                 |
| `pnpm run lint`            | Controleert of de code voldoet aan de projectstandaarden.                                   |
| `pnpm run lint-fix`        | Herstelt lint-fouten automatisch waar dat kan.                                              |

Vanuit `packages/components-react/library-react` krijg je een gedetailleerder overzicht van de tests:

| Commando        | Wat het doet               |
| :-------------- | :------------------------- |
| `pnpm run test` | Voert alle testsuites uit. |

### Proprietary

Branding, lettertypen en andere assets moeten vaak niet deel uitmaken van de EUPL-licentie. Door deze in de
`proprietary` pakketten toe te voegen, worden ze juridisch uitgesloten op basis van de LICENSE en NOTICE-bestanden. Elke
Rijksoverheidsorganisatie die met een NL Design System-thema werkt, kan hier hun thema als pakket toevoegen.

### Wie werkt er aan dit project?

Dit project is een samenwerking tussen frontend-ontwikkelaars, ontwerpers en enthousiastelingen uit diverse velden
binnen de IT-sector en overheidsorganisaties.

## Links

- **_Bug gevonden of code bekijken?_** Bezoek
  onze [GitHub repository](https://github.com/nl-design-system/rijkshuisstijl-community).

- **_Benieuwd naar onze voortgang?_** Bekijk ons huidige werk op
  het [Sprint Board](https://github.com/orgs/nl-design-system/projects/59).

- **_Blijf in contact met de community!_** Word lid van de [Code for NL Slack](https://praatmee.codefor.nl/) en join het
  `#nl-design-system` kanaal om samen te werken met de community.
