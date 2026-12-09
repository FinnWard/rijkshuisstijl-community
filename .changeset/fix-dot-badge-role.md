---
'@rijkshuisstijl-community/dot-badge-react': patch
---

De `role` van `DotBadge` is nu te overschrijven, en met `role={null}` helemaal weg te laten. Zonder `role` prop blijft de standaard `role="status"`. Daarnaast wordt een eigen `className` nu samengevoegd met de `rhc-dot-badge` class, in plaats van die te vervangen.
