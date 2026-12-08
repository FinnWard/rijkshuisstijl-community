<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Page Content (React)

De `PageContent` is de wrapper om de inhoud van de pagina, met de breedte en marges van de huisstijl. Het package exporteert de PageContent van Utrecht.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/page-content-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Documentatie

- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/page-content-react/no-side-effects`: die variant importeert geen CSS.
