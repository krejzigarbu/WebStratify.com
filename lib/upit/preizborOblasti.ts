// Preizbor oblasti iz linka „Zanima me ova usluga”: link nosi oblast u URL parametru
// (npr. /?oblast=sajtovi-i-seo#kontakt), a kontakt forma ga čita i bira tu oblast.
// Deli ga klijentski link (ZanimaMe) i forma (KontaktForma).

import { jeIzborOblasti, type IzborOblasti } from "./posaljiUpit.ts";

/** Ime URL parametra koji nosi slug oblasti. */
export const parametarOblasti = "oblast";

/**
 * Događaj na window-u kojim link javlja formi da je promenio URL preko replaceState
 * (bez ponovnog učitavanja stranice, pa forma ne bi saznala za novi parametar).
 */
export const dogadjajIzboraOblasti = "webstratify:izbor-oblasti";

/** Adresa linka za datu oblast: parametar i sidro kontakt sekcije na istoj stranici. */
export function adresaIzbora(oblast: IzborOblasti, idKontakta: string): string {
  return `?${parametarOblasti}=${encodeURIComponent(oblast)}#${idKontakta}`;
}

/** Izbor oblasti iz query stringa (location.search); nepoznata ili prazna vrednost → null. */
export function izborIzUrla(search: string): IzborOblasti | null {
  const vrednost = new URLSearchParams(search).get(parametarOblasti);
  return vrednost !== null && jeIzborOblasti(vrednost) ? vrednost : null;
}
