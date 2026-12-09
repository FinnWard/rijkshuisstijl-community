---
'@rijkshuisstijl-community/code-input-group-react': patch
---

Elk invoerveld van `CodeInputGroup` krijgt nu een eigen, uniek `id`. Voorheen kregen alle invoervelden hetzelfde `id`. Als je een `id` meegeeft, wordt die als voorvoegsel gebruikt (`<id>-0`, `<id>-1`, ...).
