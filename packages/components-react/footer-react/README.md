<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Footer (React)

De `Footer` is de basisstructuur van de paginafooter.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/footer-react @rijkshuisstijl-community/design-tokens
```

Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element. De CSS van de component zit al in het package. Alle React-componenten samen installeer je met `@rijkshuisstijl-community/components-react`.

## Gebruik

```tsx
import { Footer } from '@rijkshuisstijl-community/footer-react';
import { Link } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <Footer
    secondary={
      <div className="rhc-page-footer__navigation">
        <Link href="/privacy/">Privacy</Link>
        <Link href="/cookies/">Cookies</Link>
      </div>
    }
  />
);
```

## Documentatie

- [Ontwikkelaarsdocumentatie in Storybook](https://rijkshuisstijl-community.vercel.app/?path=/docs/rhc-react-footer--docs)
- [Richtlijnen op rijkshuisstijl-community.nl](https://rijkshuisstijl-community.nl/page-footer/)
- [README van alle React-componenten](https://github.com/nl-design-system/rijkshuisstijl-community/blob/main/packages/components-react/library-react/README.md)

## Testing

De CSS van de component zit in het package en wordt mee geïmporteerd. Unit tests in Node ondersteunen niet altijd `.css`-bestanden. Krijg je in Vitest de fout `TypeError: Unknown file extension ".css"`, zet dan `pool: 'vmThreads'` in de configuratie. Of importeer `@rijkshuisstijl-community/footer-react/no-side-effects`: die variant importeert geen CSS.
