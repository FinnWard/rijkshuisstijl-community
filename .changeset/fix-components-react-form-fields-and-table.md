---
'@rijkshuisstijl-community/components-react': patch
---

Diverse bugfixes in de formulier- en tabelcomponenten:

- `FormField` geeft overige props nu door aan het root-element, en de beschrijving krijgt het `descriptionId`, zodat `aria-describedby` van het invoerveld naar de beschrijving verwijst.
- `FormFieldSelect` geeft `required` nu door aan het `<select>`-element.
- `FormFieldCheckboxGroup` en `FormFieldRadioGroup` hebben een nieuwe `name` prop. Alle opties in de groep krijgen dezelfde `name`; zonder `name` wordt een unieke naam gegenereerd. Een `name` op een losse optie gaat voor.
- `FormFieldRadio` geeft de props van de radio button niet meer door aan de form field wrapper, voegt een eigen `className` samen met de radio classes en toont `status` nu ook.
- `ExpandableCheckboxGroup` zet `className` nu één keer, op het buitenste element, in plaats van op drie geneste elementen.
- `TableHeaderCell` zet `aria-sort` nu op het `<th>`-element.
- `TableCell` en `TableHeaderCell` voegen een eigen `style` nu samen met de uitlijning van `alignCell`, in plaats van die te overschrijven.
