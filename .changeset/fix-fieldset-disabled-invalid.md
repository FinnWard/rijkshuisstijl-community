---
'@rijkshuisstijl-community/fieldset-react': patch
---

`Fieldset` zet `disabled` en `invalid` nu op het `<fieldset>`-element: `disabled` maakt alle velden in de groep `disabled`, en `invalid` zet `aria-invalid="true"`. Daarnaast wordt een eigen `className` nu samengevoegd met de `section` class, in plaats van die te vervangen.
