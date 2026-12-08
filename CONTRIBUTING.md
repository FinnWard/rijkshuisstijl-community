<!-- @license CC0-1.0 -->

# Bijdragen aan de Rijkshuisstijl Community

Fijn dat je wilt bijdragen! Lees ook de [README](README.md) voor het opzetten van het project en de
[gedragscode](CODE_OF_CONDUCT.nl.md).

- Gebruik voor elke wijziging aan een gepubliceerd package een changeset, zie [.changeset/README.md](.changeset/README.md).
- Draai `pnpm run lint` voordat je een pull request maakt.

## Componentdocumentatie

De documentatie van elke component bestaat uit twee delen met elk een eigen doelgroep.

| Waar                                                               | Voor wie                                                         | Wat                                                                                                                                    |
| :----------------------------------------------------------------- | :--------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------- |
| [rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl) | Iedereen: ontwerpers, contentmakers, productowners en developers | Wanneer je de component wel en niet gebruikt, gebruikspatronen, tekstrichtlijnen en de WCAG-succescriteria die gelden bij het gebruik. |
| [Storybook](https://rijkshuisstijl-community.vercel.app)           | Developers                                                       | Installatie, codevoorbeelden per gebruikspatroon, anatomie, technische toegankelijkheid en de API (props).                             |

Schrijf alle documentatie in het Nederlands. Algemene richtlijnen staan alleen op de website; Storybook verwijst daar
naar met een link (story parameter `website`). Zo staat elke richtlijn maar op één plek.

### Websitepagina (algemene documentatie)

- Bestand: `apps/rijkshuisstijl-community.nl/src/content/componenten/<slug>.md`.
- `<slug>` is de naam van de component zoals in het [componentenoverzicht](https://rijkshuisstijl-community.nl/componenten/),
  in kleine letters met streepjes, bijvoorbeeld `breadcrumb-navigation` of `form-field-text-input`.
- De pagina toont de titel, status, illustratie, Figma en design tokens al automatisch. Het markdownbestand bevat alleen
  de onderstaande secties. Begin daarom met `##`, niet met `#`.
- Subcomponenten zonder eigen pagina (zoals Ordered List Item of Table Cell) beschrijf je op de pagina van de
  hoofdcomponent.
- Verwijs naar WCAG-succescriteria met de Nederlandstalige pagina's van NL Design System:
  `https://nldesignsystem.nl/wcag/<nummer>/`.
- Verwijs naar andere componenten op de website met een relatieve link, bijvoorbeeld `[Link-component](/link/)`.
- Begin het bestand na de licentie met `<!-- markdownlint-disable MD041 -->`, omdat de pagina zelf de `#`-kop al toont.

```markdown
<!-- @license CC0-1.0 -->

<!-- markdownlint-disable MD041 -->

## Wanneer gebruiken

- Situatie waarin de component de juiste keuze is.

## Wanneer niet gebruiken

- Situatie waarin je de component niet gebruikt, met het alternatief: gebruik dan een [Link-component](/link/).

## Gebruikspatronen

### Naam van het patroon

Wanneer je dit patroon gebruikt en waar je op let. Het codevoorbeeld staat in Storybook onder dezelfde naam.

## Zo moet het niet (optioneel)

- Veelgemaakte fout, waarom het een probleem is en wat je beter kunt doen.

## Inhoud en tekst (optioneel)

- Richtlijnen voor labels, koppen en andere teksten.

## Toegankelijkheid

### WCAG-succescriteria

| Succescriterium                                                 | Niveau | Wat betekent dit bij het gebruik                       |
| :-------------------------------------------------------------- | :----- | :----------------------------------------------------- |
| [1.3.1 Info en relaties](https://nldesignsystem.nl/wcag/1.3.1/) | A      | Wat de ontwerper, contentmaker of developer moet doen. |

### Toetsenbord en schermlezer (bij interactieve componenten)

| Toets | Wat er gebeurt |
| :---- | :------------- |
| `Tab` | …              |

## Gerelateerde componenten

- [Naam](/slug/): wanneer je die in plaats van of samen met deze component gebruikt.
```

### Storybook-pagina (documentatie voor developers)

- React: `packages/storybook/src/components-react/<naam>.md`, geïmporteerd in `<naam>.stories.tsx`.
- Angular: `packages/storybook-angular/src/components/<naam>.md`, geïmporteerd in `<naam>.stories.ts`.
- De `#`-kop is de titel van de docs-pagina in Storybook. Gebruik altijd `Rijkshuisstijl Community <Naam> component`.
- Herhaal de herkomst van de component niet; die staat al in de story parameter `componentOrigin`.
- Maak onder `## Gebruik` een `###`-voorbeeld voor elk gebruikspatroon van de websitepagina, met dezelfde naam.
- Codevoorbeelden zijn compleet en geldig: met alle imports, en uit het echte package
  (`@rijkshuisstijl-community/components-react`).
- Haal de props in de API Referentie uit de TypeScript-broncode. Props die van het onderliggende HTML-element komen
  (zoals `className`) hoef je niet allemaal te noemen.
- Verwijs naar andere Storybook-pagina's met het echte story-id: `[Link](/docs/rhc-link--docs)`.

````markdown
<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Naam component

Eén of twee zinnen over wat de component technisch is, bijvoorbeeld welk HTML-element hij rendert.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react
```

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { Naam } from '@rijkshuisstijl-community/components-react';

<Naam>Inhoud</Naam>;
```

### Naam van het patroon

```tsx
…
```

## Anatomie (optioneel)

- Elementen, CSS-classes en slots waaruit de component bestaat.

## Toegankelijkheid in de implementatie

- Welke semantiek en ARIA-attributen de component zelf regelt, en wat je als developer nog zelf moet doen.

## API Referentie

### Naam

| Prop   | Type     | Default | Beschrijving |
| :----- | :------- | :------ | :----------- |
| `prop` | `string` | -       | …            |
````

Zet in de story de parameters:

```ts
parameters: {
  docs: { description: { component: mergeMarkdown([readme]) } },
  website: 'https://rijkshuisstijl-community.nl/<slug>/',
  github: 'https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/<naam>-react/src/<Naam>.tsx',
  componentOrigin: 'Deze component is volledig ontwikkeld door de Rijkshuisstijl Community.',
}
```

### README van een package

Elk component-package heeft een korte README in dit formaat:

````markdown
<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Naam (React)

Eén zin over de component.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/naam-react
```

## Gebruik

```tsx
…
```

## Documentatie

- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/<slug>/)
- [Voorbeelden en API in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/<story-id>--docs)
````
