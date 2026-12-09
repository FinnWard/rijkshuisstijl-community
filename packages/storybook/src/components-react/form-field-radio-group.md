<!-- @license CC0-1.0 -->

# Rijkshuisstijl Community FormFieldRadioGroup component

Deze component is deel van [FormField](https://www.figma.com/design/txFX5MGRf4O904dtIFcGTF/NLDS---Rijkshuisstijl---Bibliotheek?node-id=958-1925&node-type=canvas&t=HiNKOQhf1hQtLZrr-0)

## FormFieldRadioGroup met [FormFieldRadio](/docs/rijkhuisstijl-form-field-radio--docs)

### Usage

```jsx
import { FormFieldRadioGroup, FormFieldRadio } from '@rijkshuisstijl-community/components-react';

<FormFieldRadioGroup name="radio-group-name">
  <FormFieldRadio label="Radio 1" />
  <FormFieldRadio label="Radio 2" />
  <FormFieldRadio label="Radio 3" />
</FormFieldRadioGroup>;
```

Alle radio options in een `FormFieldRadioGroup` krijgen dezelfde `name`, zodat er maar één optie tegelijk geselecteerd kan worden. Gebruik de `name` property van de group om die naam zelf te kiezen; zonder `name` wordt een unieke naam gegenereerd. Een `name` op een losse `FormFieldRadio` gaat voor de naam van de group.
