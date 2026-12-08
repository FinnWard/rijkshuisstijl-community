<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community Language Navigation component

Met de `LanguageNavigation` kiest de gebruiker een andere taal van de pagina. De component bestaat uit vier delen: `LanguageNavigation` (de container met de state), `LanguageNavigation.Trigger`, `LanguageNavigation.Content` en `LanguageNavigation.Item`.

## Installatie

```bash
pnpm add @rijkshuisstijl-community/components-react @rijkshuisstijl-community/design-tokens
```

Heb je alleen deze component nodig, installeer dan `@rijkshuisstijl-community/language-navigation-react`.
Importeer `@rijkshuisstijl-community/design-tokens/dist/index.css` en zet de class `rhc-theme` op een voorouder-element, anders heeft de component geen styling.
Zie de [README van de React componenten](?path=/docs/react-components-readme--docs) voor de volledige installatie.

## Gebruik

### Eenvoudig voorbeeld

```tsx
import { LanguageNavigation } from '@rijkshuisstijl-community/components-react';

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

### Taalkeuze in de header

Gebruik `href` als elke taal een eigen URL heeft; dat heeft de voorkeur. Gebruik `onClick` als de taal in de applicatie wordt gewisseld, bijvoorbeeld met een i18n-bibliotheek.

```tsx
const { setLocale } = useI18n();

<LanguageNavigation aria-label="Taalkeuze" defaultSelectedLanguage="Nederlands">
  <LanguageNavigation.Trigger />
  <LanguageNavigation.Content>
    <LanguageNavigation.Item lang="nl" languageName="Nederlands" onClick={() => setLocale('nl')} />
    <LanguageNavigation.Item
      lang="en"
      languageName="English"
      localLanguageName="Engels"
      onClick={() => setLocale('en')}
    />
  </LanguageNavigation.Content>
</LanguageNavigation>;
```

### Taalkeuze als links

Met `defaultOpen` is de lijst bij het laden al zichtbaar. Met `open` en `onOpenChange` bepaal je zelf of de lijst open is.

```tsx
<LanguageNavigation aria-label="Taalkeuze" defaultOpen defaultSelectedLanguage="Nederlands">
  <LanguageNavigation.Content closeOnOutsideClick={false}>
    <LanguageNavigation.Item href="/nl/" lang="nl" languageName="Nederlands" />
    <LanguageNavigation.Item href="/en/" lang="en" languageName="English" localLanguageName="Engels" />
  </LanguageNavigation.Content>
</LanguageNavigation>
```

### Taalkeuze zonder icoon

```tsx
<LanguageNavigation.Trigger showIcon={false} />
```

### Veel talen

Bij veel talen houd je de gekozen taal zelf bij met `selectedLanguage` en `onLanguageChange`.

```tsx
const [taal, setTaal] = useState('Nederlands');

<LanguageNavigation aria-label="Taalkeuze" selectedLanguage={taal} onLanguageChange={setTaal}>
  <LanguageNavigation.Trigger />
  <LanguageNavigation.Content>
    {talen.map((t) => (
      <LanguageNavigation.Item
        href={t.href}
        key={t.lang}
        lang={t.lang}
        languageName={t.naam}
        localLanguageName={t.lokaleNaam}
      />
    ))}
  </LanguageNavigation.Content>
</LanguageNavigation>;
```

## Toegankelijkheid in de implementatie

- De component staat in een `<nav>`. Geef een `aria-label` in de taal van de pagina, zoals "Taalkeuze" (WCAG 2.4.1 en 4.1.2).
- Elke taalnaam krijgt het `lang`-attribuut van die taal, zodat schermlezers hem goed uitspreken (WCAG 3.1.2).
- De trigger heeft `aria-expanded` en `aria-controls`. `Escape` sluit de lijst en zet de focus terug op de trigger.
- De opties zijn links of buttons, geen `<option>`-elementen: de gebruiker gaat er met `Tab` doorheen, niet met de pijltjestoetsen.
- Geef bij elk item `href` of `onClick`, niet allebei. Met `href` wordt het een `<a>`, met `onClick` een `<button>`.

## API Referentie

### LanguageNavigation

De container. Overige HTML-attributen worden doorgegeven.

| Prop                      | Type                         | Default | Beschrijving                                               |
| ------------------------- | ---------------------------- | ------- | ---------------------------------------------------------- |
| `aria-label`              | `string`                     | -       | Naam van de navigatie, in de taal van de pagina.           |
| `defaultSelectedLanguage` | `string`                     | -       | Gekozen taal bij het laden; gelijk aan een `languageName`. |
| `selectedLanguage`        | `string`                     | -       | Gecontroleerde gekozen taal.                               |
| `onLanguageChange`        | `(language: string) => void` | -       | Wordt aangeroepen als de gebruiker een taal kiest.         |
| `defaultOpen`             | `boolean`                    | `false` | Lijst is bij het laden open.                               |
| `open`                    | `boolean`                    | -       | Gecontroleerde open-staat.                                 |
| `onOpenChange`            | `(open: boolean) => void`    | -       | Wordt aangeroepen als de lijst opent of sluit.             |
| `closeOnSelect`           | `boolean`                    | `true`  | Sluit de lijst na het kiezen van een taal.                 |

### LanguageNavigation.Trigger

Button die de lijst opent en sluit. Toont standaard de gekozen taal.

| Prop       | Type        | Default | Beschrijving                                    |
| ---------- | ----------- | ------- | ----------------------------------------------- |
| `showIcon` | `boolean`   | `true`  | Toon een pijl die aangeeft of de lijst open is. |
| `children` | `ReactNode` | -       | Eigen inhoud in plaats van de gekozen taal.     |

### LanguageNavigation.Content

De lijst met talen (`<ul>`). Wordt alleen getoond als de lijst open is.

| Prop                  | Type      | Default | Beschrijving                                 |
| --------------------- | --------- | ------- | -------------------------------------------- |
| `closeOnOutsideClick` | `boolean` | `true`  | Sluit de lijst bij een klik buiten de lijst. |

### LanguageNavigation.Item

| Prop                | Type                                             | Default | Beschrijving                                              |
| ------------------- | ------------------------------------------------ | ------- | --------------------------------------------------------- |
| `lang`              | `string`                                         | -       | Taalcode, zoals `nl` of `en`. Verplicht.                  |
| `languageName`      | `string`                                         | -       | Naam van de taal in die taal, zoals "English". Verplicht. |
| `localLanguageName` | `string`                                         | -       | Naam van de taal in de gekozen taal, zoals "Engels".      |
| `href`              | `string`                                         | -       | URL van de pagina in deze taal; rendert een link.         |
| `onClick`           | `(event: MouseEvent<HTMLButtonElement>) => void` | -       | Rendert een button.                                       |
| `closeOnSelect`     | `boolean`                                        | -       | Sluit de lijst na het kiezen van deze taal.               |
