<!-- @license CC0-1.0 -->

# Website rijkshuisstijl-community.nl

De broncode van [rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/). De website bevat de algemene documentatie van de componenten. Die is bedoeld voor ontwerpers, redacteuren, product owners en ontwikkelaars:

- wanneer je een component wel en niet gebruikt;
- gebruikspatronen;
- de WCAG-succescriteria die bij het gebruik horen.

Documentatie voor ontwikkelaars (installatie, codevoorbeelden en API) staat in de [Storybook](https://rijkshuisstijl-community.vercel.app/). Zie [CONTRIBUTING.md](../../CONTRIBUTING.md#componentdocumentatie) voor de verdeling en de sjablonen.

De website is gebouwd met [Next.js](https://nextjs.org/) als statische export (`output: 'export'`) en gebruikt de componenten uit `@rijkshuisstijl-community/components-react`.

## Lokaal starten

Installeer en bouw eerst de monorepo vanuit de hoofdmap:

```bash
pnpm install
```

```bash
pnpm run build
```

Start daarna de ontwikkelserver, ook vanuit de hoofdmap:

```bash
pnpm run start:website
```

Open [http://localhost:3000](http://localhost:3000). Wijzigingen in `src/` worden direct ververst.

## Bouwen

```bash
pnpm --filter @rijkshuisstijl-community/website build
```

De statische website komt in `dist/`. Bekijk het resultaat met:

```bash
pnpm --filter @rijkshuisstijl-community/website start
```

## Mappenstructuur

| Pad                                      | Inhoud                                                                    |
| ---------------------------------------- | ------------------------------------------------------------------------- |
| `src/app/page.tsx`                       | De homepagina                                                             |
| `src/app/[slug]/page.tsx`                | Eén pagina per component, bijvoorbeeld `/button/`                         |
| `src/app/[slug]/ComponentGuidelines.tsx` | Zet de richtlijnen uit `src/content/componenten/` om naar RHC-componenten |
| `src/app/componenten/`                   | Het overzicht van alle componenten                                        |
| `src/app/voorbeelden/` en andere mappen  | Voorbeeldpagina's die laten zien hoe componenten samen werken             |
| `src/content/componenten/<slug>.md`      | De richtlijnen per component                                              |

De lijst met componenten, de korte beschrijvingen, de Figma-links en de Storybook-links komen uit `packages/storybook/src/templates/componenten/` (`componenten-data.json` en `transform.ts`).

## Richtlijnen van een component toevoegen of aanpassen

1. Zoek de slug van de component. Dat is de URL van de pagina zonder schuine strepen, bijvoorbeeld `form-field-text-input` voor `/form-field-text-input/`.
2. Maak of bewerk `src/content/componenten/<slug>.md`. Volg sjabloon A in [CONTRIBUTING.md](../../CONTRIBUTING.md#componentdocumentatie): Wanneer gebruiken, Wanneer niet gebruiken, Gebruikspatronen, Toegankelijkheid met de WCAG-tabel, en Gerelateerde componenten.
3. Gebruik `##` voor secties en `###` voor patronen. De pagina zet ze om naar koppen op het juiste niveau en maakt er de inhoudsopgave "Op deze pagina" van.
4. Link naar andere componenten met een relatieve link, bijvoorbeeld `[Link](/link/)`. Link naar WCAG met de [Nederlandse vertaling van WCAG 2.1](https://www.w3.org/Translations/WCAG21-nl/).
5. Geef elk gebruikspatroon een codevoorbeeld met dezelfde naam in de Storybook-documentatie van de component.
6. Controleer de pagina met `pnpm run start:website` en draai `pnpm lint:md`.

Heeft een component nog geen beschrijving of een verkeerde Storybook-link? Pas dan `descriptions` of `storybookIds` aan in `packages/storybook/src/templates/componenten/transform.ts`.
