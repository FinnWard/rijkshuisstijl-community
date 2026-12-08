/**
 * Maakt van een koptekst een id voor gebruik in een anker-link, bijvoorbeeld:
 * "Wanneer niet gebruiken" wordt "wanneer-niet-gebruiken".
 */
export const slugifyHeading = (input: string): string =>
  input
    .normalize('NFD')
    .replaceAll(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, '-')
    .replaceAll(/^-|-$/g, '');
