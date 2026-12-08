<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Page Layout (React)

De `PageLayout` is de buitenste wrapper van de pagina-layout. Het package exporteert de PageLayout van Utrecht.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/page-layout-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Documentatie

- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/page-layout-react/no-side-effects`: die variant importeert geen CSS.
