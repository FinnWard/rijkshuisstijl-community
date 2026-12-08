<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Language Navigation (React)

Met de `LanguageNavigation` kiest de gebruiker een andere taal van de pagina.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/language-navigation-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { LanguageNavigation } from '@rijkshuisstijl-community/language-navigation-react';

export const Voorbeeld = () => (
  <LanguageNavigation aria-label="Taalkeuze" defaultSelectedLanguage="Nederlands">
    <LanguageNavigation.Trigger />
    <LanguageNavigation.Content>
      <LanguageNavigation.Item href="/nl/" lang="nl" languageName="Nederlands" />
      <LanguageNavigation.Item href="/en/" lang="en" languageName="English" localLanguageName="Engels" />
      <LanguageNavigation.Item href="/de/" lang="de" languageName="Deutsch" localLanguageName="Duits" />
    </LanguageNavigation.Content>
  </LanguageNavigation>
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-language-navigation--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/language-navigation/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/language-navigation-react/no-side-effects`: die variant importeert geen CSS.
