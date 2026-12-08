<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community - Storybook Angular

De Storybook met de documentatie voor ontwikkelaars van [`@rijkshuisstijl-community/components-angular`](../components-angular/README.md). Per component vind je de installatie, Angular-codevoorbeelden, de anatomie, aandachtspunten voor een toegankelijke implementatie en de API (selector en `@Input()`s).

De gepubliceerde versie staat op [rijkshuisstijl-community-storybook-angular.vercel.app](https://rijkshuisstijl-community-storybook-angular.vercel.app/). Algemene richtlijnen, zoals wanneer je een component gebruikt en welke WCAG-criteria gelden, staan op [rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/).

## Starten

Vanuit de hoofdmap van de monorepo:

```bash
pnpm install
```

```bash
pnpm run build
```

```bash
pnpm --filter @rijkshuisstijl-community/storybook-angular storybook
```

Open [http://localhost:6008](http://localhost:6008).

Een statische versie bouw je met `pnpm --filter @rijkshuisstijl-community/storybook-angular build`. Het resultaat komt in `dist/`.

## Mappenstructuur

| Pad               | Inhoud                                                                                       |
| ----------------- | -------------------------------------------------------------------------------------------- |
| `.storybook/`     | Configuratie. `overview.mdx` is het Docs-sjabloon met de links naar website, Figma en GitHub |
| `src/components/` | Stories en documentatie (`<naam>.md`) per component                                          |
| `src/templates/`  | Voorbeeldpagina's                                                                            |

## Documentatie van een component schrijven

Elke component heeft een Markdown-bestand naast de story, bijvoorbeeld `src/components/heading.md`. Volg sjabloon B in [CONTRIBUTING.md](../../CONTRIBUTING.md#componentdocumentatie), met Angular-voorbeelden. Neem de selectors en `@Input()`s over uit de broncode in `packages/components-angular/src/`, zodat de API-tabel klopt.

Koppel de documentatie en de links in de story:

```ts
import type { Meta } from '@storybook/angular';
import readme from './heading.md';
import { HeadingComponent } from '../../../components-angular/src/public-api';

const meta: Meta<HeadingComponent> = {
  title: 'Heading',
  id: 'rhc-angular-heading',
  component: HeadingComponent,
  parameters: {
    docs: { description: { component: readme } },
    website: 'https://rijkshuisstijl-community.nl/heading/',
  },
};
```

Dit package is onderdeel van het [Rijkshuisstijl Community](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/README.md) project.
