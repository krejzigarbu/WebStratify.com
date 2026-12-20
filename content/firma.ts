// Podaci o firmi — jedino mesto. Koriste ih podnožje, kontakt, JSON-LD, mailto, metapodaci, sitemap i robots.
export const firma = {
  ime: "WebStratify",
  domen: "https://webstratify.com",
  email: "info@webstratify.com",
} as const;

/**
 * Apsolutna adresa putanje na domenu firme, u istom obliku kao canonical u `<head>`:
 * root je `https://webstratify.com`, bez kose crte na kraju.
 */
export const adresaNaDomenu = (putanja: string) => (putanja === "/" ? firma.domen : `${firma.domen}${putanja}`);
