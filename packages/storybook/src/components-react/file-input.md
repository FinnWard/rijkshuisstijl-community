<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community File Input component

Met de `FileInput` kiest de gebruiker één of meer bestanden. De component toont een button, een lijst met gekozen bestanden met een knop om te verwijderen, en een foutmelding per bestand dat niet aan de eisen voldoet.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/file-input-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { FileInput } from '@rijkshuisstijl-community/components-react';

export const Voorbeeld = () => (
  <FileInput
    allowedFileTypes=".pdf,.jpg,.png"
    buttonText="Bestanden kiezen"
    fileSizeErrorMessage="Het bestand is groter dan 10 MB."
    fileTypeErrorMessage="Dit type bestand is niet toegestaan."
    maxFileSizeInBytes={10_000_000}
  />
);
```

### Bestanden toevoegen

Children worden boven de button getoond. Zet daar het label en de uitleg.

```tsx
import { FileInput, Paragraph } from '@rijkshuisstijl-community/components-react';

export const MetUitleg = () => (
  <FileInput
    allowedFileTypes=".pdf,.jpg,.png"
    buttonText="Bewijsstukken toevoegen"
    fileSizeErrorMessage="Het bestand is groter dan 10 MB."
    fileTypeErrorMessage="Dit type bestand is niet toegestaan."
    maxFileSizeInBytes={10_000_000}
  >
    <Paragraph>Voeg je loonstroken toe.</Paragraph>
  </FileInput>
);
```

### Bestanden met controle op type en grootte

Vermeld de eisen in de tekst bij de component. `allowedFileTypes` wordt ook het `accept`-attribuut van het input-element.

```tsx
<FileInput
  allowedFileTypes=".pdf"
  buttonText="PDF kiezen"
  fileSizeErrorMessage="Het bestand is groter dan 5 MB. Kies een kleiner bestand."
  fileTypeErrorMessage="Je kunt alleen PDF-bestanden toevoegen."
  maxFileSizeInBytes={5_000_000}
>
  <Paragraph>Alleen PDF, maximaal 5 MB per bestand.</Paragraph>
</FileInput>
```

### Gekozen bestanden doorgeven

Met `onValueChange` krijg je de actuele lijst bestanden na elke wijziging. Met `defaultFiles` staan eerder gekozen bestanden al in de lijst.

```tsx
import { FileInput } from '@rijkshuisstijl-community/components-react';
import { useState } from 'react';

export const Doorgeven = ({ eerdereBestanden }: { eerdereBestanden: File[] }) => {
  const [bestanden, setBestanden] = useState<File[]>(eerdereBestanden);

  return (
    <FileInput
      allowedFileTypes=".pdf"
      buttonText="Bestanden kiezen"
      defaultFiles={eerdereBestanden}
      fileSizeErrorMessage="Het bestand is te groot."
      fileTypeErrorMessage="Dit type bestand is niet toegestaan."
      maxFileSizeInBytes={5_000_000}
      onValueChange={setBestanden}
    />
  );
};
```

## Toegankelijkheid in de implementatie

- Het `<input type="file">` is verborgen; de gebruiker bedient de button. Zorg dat de button een duidelijke tekst heeft en dat het label en de eisen in tekst bij de component staan (WCAG 3.3.2).
- Foutmeldingen staan bij het bestand in tekst, niet alleen in kleur (WCAG 1.4.1 en 3.3.1).
- Controleer bestanden ook op de server: de controle in de browser is alleen voor het gemak van de gebruiker.

## API Referentie

### FileInput

| Prop                   | Type                                                                      | Default                     | Beschrijving                                            |
| ---------------------- | ------------------------------------------------------------------------- | --------------------------- | ------------------------------------------------------- |
| `buttonText`           | `string`                                                                  | -                           | Tekst van de button. Verplicht.                         |
| `allowedFileTypes`     | `string`                                                                  | -                           | Toegestane bestandstypen, zoals `.pdf,.jpg`. Verplicht. |
| `maxFileSizeInBytes`   | `number`                                                                  | -                           | Maximale grootte per bestand. Verplicht.                |
| `fileSizeErrorMessage` | `string`                                                                  | -                           | Foutmelding bij een te groot bestand. Verplicht.        |
| `fileTypeErrorMessage` | `string`                                                                  | -                           | Foutmelding bij een niet toegestaan type. Verplicht.    |
| `buttonAppearance`     | `'primary-action-button' \| 'secondary-action-button' \| 'subtle-button'` | `'secondary-action-button'` | Variant van de button.                                  |
| `onValueChange`        | `(files: File[]) => void`                                                 | -                           | Wordt aangeroepen met alle gekozen bestanden.           |
| `defaultFiles`         | `File[]`                                                                  | -                           | Bestanden die bij het laden al in de lijst staan.       |
| `children`             | `ReactNode`                                                               | -                           | Inhoud boven de button, zoals uitleg.                   |
