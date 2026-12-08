<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community - Storybook

De Storybook met de documentatie voor ontwikkelaars van de Rijkshuisstijl Community. Je vindt hier per component:

- de installatie;
- codevoorbeelden per gebruikspatroon;
- de anatomie;
- aandachtspunten voor een toegankelijke implementatie;
- de API.

De gepubliceerde versie staat op [rijkshuisstijl-community.vercel.app](https://rijkshuisstijl-community.vercel.app/). Algemene richtlijnen, zoals wanneer je een component gebruikt en welke WCAG-criteria gelden, staan op [rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/).

## Starten

Vanuit de hoofdmap van de monorepo:

```bash
pnpm install
```

```bash
pnpm run build
```

```bash
pnpm --filter @rijkshuisstijl-community/storybook storybook
```

Open [http://localhost:6006](http://localhost:6006).

Een statische versie bouw je met `pnpm --filter @rijkshuisstijl-community/storybook build`. Het resultaat komt in `dist/`.

## Mappenstructuur

| Pad                     | Inhoud                                                                                                               |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `.storybook/`           | Configuratie. `preview.tsx` toont bovenaan elke Docs-pagina de links naar website, NL Design System, Figma en GitHub |
| `src/components-react/` | Stories en documentatie (`<naam>.md`) van de React-componenten                                                       |
| `src/components-css/`   | Stories van de CSS-componenten                                                                                       |
| `src/components-twig/`  | Stories van de Twig-templates                                                                                        |
| `src/web-components/`   | Stories van de web components                                                                                        |
| `src/documentation/`    | Algemene pagina's, zoals de introductie en de design tokens                                                          |
| `src/templates/`        | Voorbeeldpagina's en de componentenlijst die de website ook gebruikt                                                 |

## Documentatie van een component schrijven

Elke component heeft een Markdown-bestand naast de story, bijvoorbeeld `src/components-react/button.md`. Volg sjabloon B in [CONTRIBUTING.md](../../CONTRIBUTING.md#componentdocumentatie). Koppel het bestand in de story met `mergeMarkdown` uit [`@rijkshuisstijl-community/storybook-tooling`](../storybook-tooling/README.md):

```tsx
import { mergeMarkdown } from '@rijkshuisstijl-community/storybook-tooling/markdownUtils';
import readme from './button.md?raw';

const meta = {
  title: 'Button',
  parameters: {
    docs: { description: { component: mergeMarkdown([readme]) } },
    website: 'https://rijkshuisstijl-community.nl/button/',
    github:
      'https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/button-react/src/Button.tsx',
  },
};
```

## Testen

```bash
pnpm --filter @rijkshuisstijl-community/storybook test-storybook
```

Dit package is onderdeel van het [Rijkshuisstijl Community](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/README.md) project.
