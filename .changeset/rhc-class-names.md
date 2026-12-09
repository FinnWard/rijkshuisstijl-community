---
'@rijkshuisstijl-community/accordion-react': minor
'@rijkshuisstijl-community/action-group-react': minor
'@rijkshuisstijl-community/body-react': minor
'@rijkshuisstijl-community/column-layout-react': minor
'@rijkshuisstijl-community/components-react': minor
'@rijkshuisstijl-community/drawer-react': minor
'@rijkshuisstijl-community/fieldset-react': minor
'@rijkshuisstijl-community/heading-group-react': minor
'@rijkshuisstijl-community/icon-react': minor
'@rijkshuisstijl-community/image-react': minor
'@rijkshuisstijl-community/link-button-react': minor
'@rijkshuisstijl-community/listbox-react': minor
'@rijkshuisstijl-community/ordered-list-react': minor
'@rijkshuisstijl-community/page-body-react': minor
'@rijkshuisstijl-community/page-content-react': minor
'@rijkshuisstijl-community/page-layout-react': minor
'@rijkshuisstijl-community/page-number-navigation-react': minor
'@rijkshuisstijl-community/root-react': minor
'@rijkshuisstijl-community/unordered-list-item-react': minor
---

Componenten die op een component van een ander design system gebaseerd zijn, hebben nu ook een `rhc-` class name, zodat je ze in je eigen CSS kunt selecteren zonder de class names van dat design system: `rhc-accordion`, `rhc-accordion__section`, `rhc-action-group`, `rhc-body`, `rhc-column-layout`, `rhc-drawer`, `rhc-fieldset` (met `rhc-fieldset--section`, `rhc-fieldset__legend`, `rhc-fieldset__legend--disabled` en `rhc-fieldset__legend--invalid`), `rhc-form-field-error-message`, `rhc-form-summary` (met `__item`, `__key`, `__value` en `__actions`), `rhc-heading-group`, `rhc-icon`, `rhc-image`, `rhc-link-button`, `rhc-listbox` (met `__option` en `__group`), `rhc-ordered-list` (met `__item`), `rhc-page-body`, `rhc-page-content`, `rhc-page-layout`, `rhc-page-number-navigation`, `rhc-root`, `rhc-table__header`, `__body`, `__footer`, `__row`, `__cell`, `__header-cell` en `__caption`, en `rhc-unordered-list__item`.

Ook opgelost:

- Fieldset: een eigen `className` overschreef de class name voor `section`. Nu worden beide gebruikt.
- TableCaption: een eigen `className` overschreef de class name voor `dir="rtl"`. Nu worden beide gebruikt.
