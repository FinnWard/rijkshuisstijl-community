<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community

De Rijkshuisstijl Community is een samenwerkingsverband dat [NL Design System](https://nldesignsystem.nl/)-componenten geschikt maakt voor projecten die aan de [Rijkshuisstijl](https://www.rijkshuisstijl.nl/) moeten voldoen. De componenten zijn open source en beschikbaar als CSS, React, Angular, web components en Twig.

## Waar vind je wat?

| Je zoekt…                                                                                 | Kijk op                                                                                                                        |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Wanneer je een component gebruikt, gebruikspatronen, tekst en de WCAG-criteria die gelden | [rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/)                                                            |
| Installatie, codevoorbeelden, anatomie en API voor React, CSS, web components en Twig     | Deze Storybook                                                                                                                 |
| Codevoorbeelden en API voor Angular                                                       | [Storybook Angular](https://rijkshuisstijl-community-storybook-angular.vercel.app/)                                            |
| Ontwerpen in Figma                                                                        | [NLDS – Rijkshuisstijl – Bibliotheek](https://www.figma.com/design/txFX5MGRf4O904dtIFcGTF/NLDS---Rijkshuisstijl---Bibliotheek) |
| Broncode, issues en bijdragen                                                             | [GitHub](https://github.com/nl-design-system/rijkshuisstijl-community)                                                         |

Bovenaan elke componentpagina in deze Storybook staan links naar de richtlijnen op de website, de pagina op nldesignsystem.nl, Figma en de broncode.

## Snel aan de slag met React

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens @rijkshuisstijl-community/font
```

```tsx
import '@rijkshuisstijl-community/design-tokens/dist/index.css';
import '@rijkshuisstijl-community/font/dist/index.css';
import { Button, Heading, Paragraph } from '@rijkshuisstijl-community/components-react';

export const App = () => (
  <div className="rhc-theme">
    <Heading level={1}>Aanvraag indienen</Heading>
    <Paragraph>Vul het formulier in en verstuur uw aanvraag.</Paragraph>
    <Button purpose="primary">Verder</Button>
  </div>
);
```

De class `rhc-theme` zet het standaardthema aan. De themakeuze in de werkbalk van deze Storybook laat de andere kleurthema's zien, zoals `lintblauw` en `robijnrood`. Elk thema heeft ook een `-information-dense`-variant met compactere afmetingen.

Gebruik je geen React? Lees dan de [README van het project](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/README.md) voor CSS, Angular, web components en Twig.

## Over NL Design System

Het NL Design System is een gezamenlijk design system van Nederlandse overheidsorganisaties. Zij delen principes, interactiepatronen en code, zodat de online dienstverlening van de overheid begrijpelijk, gebruiksvriendelijk en toegankelijk wordt, zonder dubbel werk. Binnen de afspraken blijft ruimte voor de eigen identiteit van een organisatie. De Rijkshuisstijl Community gebruikt die afspraken en voegt de huisstijl van de Rijksoverheid toe.

Meer weten? Kijk op [nldesignsystem.nl](https://nldesignsystem.nl/) of neem contact op via [info@nldesignsystem.nl](mailto:info@nldesignsystem.nl).

## Bijdragen

Bijdragen zijn welkom. Lees [CONTRIBUTING.md](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/CONTRIBUTING.md) voor de werkwijze en de sjablonen voor componentdocumentatie.
