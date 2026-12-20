"use server";

import { posaljiUpit, type Ishod } from "./posaljiUpit";

/**
 * Stanje kontakt forme (useActionState): ishod poslednjeg slanja, null pre prvog.
 * Bez `spam`: odgovor akcije vidi i bot, pa mu se spam predstavlja kao `poslato`, kao Upit
 * koji bi Resend prihvatio (spam se otkriva tek kad je direktno slanje podešeno).
 */
export type StanjeForme = Exclude<Ishod, { vrsta: "spam" }> | null;

// Server Action kontakt forme: tanak omotač oko modula „pošalji Upit”.
// Dostupna je svakom ko pošalje POST, pa sve proverava posaljiUpit, a ne forma.
// Podešavanja se čitaju pri svakom zahtevu i ostaju na serveru (bez NEXT_PUBLIC_ prefiksa):
// RESEND_API_KEY (Resend ključ), CONTACT_FROM (pošiljalac na verifikovanom domenu),
// CONTACT_TO (sanduče agencije). Ako neka nedostaje, forma radi u mailto režimu.
export async function posaljiUpitAkcija(_prethodno: StanjeForme, podaci: FormData): Promise<StanjeForme> {
  const ishod = await posaljiUpit(podaci, {
    kljuc: process.env.RESEND_API_KEY,
    posiljalac: process.env.CONTACT_FROM,
    primalac: process.env.CONTACT_TO,
    fetch,
    // Jedan red po Upitu: samo ishod i Resend status, nikad sadržaj Upita (vidi ZapisUpita).
    log: (zapis) => console.info("kontakt-forma", JSON.stringify(zapis)),
  });
  return ishod.vrsta === "spam" ? { vrsta: "poslato" } : ishod;
}
