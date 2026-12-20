// Modul „pošalji Upit” (serverski). Jedna funkcija prima podatke forme i okruženje,
// a vraća ishod. Zavisnosti dolaze spolja, pa se testira bez mreže (posaljiUpit.test.ts).
// Uvozi se sa nastavkom .ts i relativnom putanjom, da ga Node test runner izvrši bez dodatnih paketa.

import { sr } from "../../content/sr.ts";
import { kljuceviOblasti, nazivOblasti, type Jezik } from "../../content/tip.ts";

/** Vrednosti polja „oblast”: tri Oblasti saradnje i „Potrebna mi je preporuka”. */
export const izboriOblasti = [...kljuceviOblasti, "preporuka"] as const;

export type IzborOblasti = (typeof izboriOblasti)[number];

/** Da li je vrednost jedan od izbora oblasti (polje forme ili URL parametar). */
export function jeIzborOblasti(vrednost: string): vrednost is IzborOblasti {
  return (izboriOblasti as readonly string[]).includes(vrednost);
}

export type GreskePoPolju = {
  ime?: "obavezno" | "predugacko";
  email?: "obavezno" | "neispravan";
  oblast?: "obavezno" | "nepoznata";
  poruka?: "obavezno" | "predugacko";
};

/** Polja kontakt forme; ista imena nosi FormData. */
export type PoljeUpita = keyof GreskePoPolju;

/** Ispravan Upit, sa očišćenim vrednostima polja. */
export type Upit = { ime: string; email: string; oblast: IzborOblasti; poruka: string };

export type Ishod =
  | { vrsta: "nevalidno"; greske: GreskePoPolju }
  // Bot: ništa se ne šalje. Spolja mora da izgleda kao „poslato” (vidi akcija.ts).
  | { vrsta: "spam" }
  // Upit nije poslat. Vraća ga nazad, da UI od njega napravi mailto i tekst za kopiranje.
  | { vrsta: "nije_podeseno"; upit: Upit }
  // Resend je prihvatio zahtev. Tek tada Klijent vidi „Poslato”.
  | { vrsta: "poslato" }
  // Resend je odbio zahtev ili mreža nije uspela. UI nudi ponovni pokušaj i mailto.
  | { vrsta: "greska"; upit: Upit };

/**
 * Jedini zapis koji modul loguje: ishod i HTTP status Resend-a, kad je Resend odgovorio.
 * Namerno bez ijednog polja Upita (ime, email, poruka), da podaci Klijenata ne odu u logove.
 */
export type ZapisLoga = { ishod: Ishod["vrsta"]; resendStatus?: number };

/**
 * Podešavanja direktnog slanja (serverske promenljive okruženja), fetch i loger.
 * Ako ključ, pošiljalac ili primalac nedostaje ili je prazan, direktno slanje nije podešeno.
 */
export type Okruzenje = {
  /** Resend API ključ. */
  kljuc: string | undefined;
  /** Adresa pošiljaoca na domenu verifikovanom u Resend-u, npr. "WebStratify <forma@send.webstratify.com>". */
  posiljalac: string | undefined;
  /** Sanduče agencije koje prima Upite. */
  primalac: string | undefined;
  fetch: typeof globalThis.fetch;
  /** Prima jedan zapis po Upitu. */
  log: (zapis: ZapisLoga) => void;
};

// Okruženje kad je direktno slanje podešeno: sve vrednosti postoje.
type PodesenoSlanje = { kljuc: string; posiljalac: string; primalac: string; fetch: typeof globalThis.fetch };

/**
 * Polje-mamac (honeypot), skriveno od ljudi. Ljudi ga ne vide; botovi popunjavaju sva polja, a ime
 * „website” ih posebno privlači. Popunjeno → `spam`.
 */
export const poljeMamac = "website";

/**
 * Polje sa brojem milisekundi od učitavanja stranice do slanja; forma ga meri u pregledaču
 * (performance.now), pa razlika između sata Klijenta i servera ne utiče.
 */
export const poljeProteklo = "proteklo";

/** Upit poslat brže od ovoga posle učitavanja stranice je `spam` (ms). */
export const najkraceSlanje = 3000;

/** Najveća dužina polja, u znakovima (email: najduža adresa po RFC 5321). Forma ih koristi kao maxLength. */
export const najduze = { ime: 100, email: 254, poruka: 5000 } as const;

// Jedno @, bez razmaka, i tačka u domenu. Stroža provera je posao mejl servera.
const oblikEmaila = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function tekst(podaci: FormData, polje: string): string {
  const vrednost = podaci.get(polje);
  return typeof vrednost === "string" ? vrednost.trim() : "";
}

// Mejl je na srpskom, jeziku agencije, bez obzira na jezik stranice.
const naziviJezika = { sr: "srpski", en: "engleski" } as const satisfies Record<Jezik, string>;

// Šalje Upit agenciji preko Resend API-ja. Vraća HTTP status odgovora (prihvaćen je
// tek kad je 2xx), a undefined kad mreža ne uspe ili istekne vreme.
async function zahtevResendu(
  upit: Upit,
  jezik: Jezik,
  { kljuc, posiljalac, primalac, fetch }: PodesenoSlanje,
): Promise<number | undefined> {
  const oblast = nazivOblasti(sr, upit.oblast);
  try {
    const odgovor = await fetch("https://api.resend.com/emails", {
      method: "POST",
      // Da Klijent ne čeka unedogled ako Resend ne odgovara; prekid je izuzetak.
      signal: AbortSignal.timeout(10_000),
      headers: { Authorization: `Bearer ${kljuc}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: posiljalac,
        to: [primalac],
        reply_to: upit.email,
        subject: `Upit sa sajta: ${oblast}`,
        text: [
          `Ime: ${upit.ime}`,
          `Email: ${upit.email}`,
          `Oblast saradnje: ${oblast}`,
          `Jezik stranice: ${naziviJezika[jezik]}`,
          "",
          "Poruka:",
          upit.poruka,
        ].join("\n"),
      }),
    });
    // Telo odgovora nije potrebno; otkazuje se da ne drži konekciju.
    await odgovor.body?.cancel();
    return odgovor.status;
  } catch {
    return undefined;
  }
}

// Popunjeno polje-mamac ili slanje brže od najkraceSlanje.
function jeSpam(podaci: FormData): boolean {
  if (tekst(podaci, poljeMamac)) return true;
  // Bez izmerenog vremena (forma poslata pre nego što se JS učitao) provera se preskače,
  // da se Upit stvarnog Klijenta ne izgubi. Negacija >= namerno: vrednost koja nije broj
  // (NaN) je spam, jer je pregledač ne šalje.
  const proteklo = tekst(podaci, poljeProteklo);
  return proteklo !== "" && !(Number(proteklo) >= najkraceSlanje);
}

export async function posaljiUpit(podaci: FormData, okruzenje: Okruzenje): Promise<Ishod> {
  const { ishod, resendStatus } = await obradiUpit(podaci, okruzenje);
  // Jedino mesto logovanja; zapis se gradi samo od vrste ishoda i statusa.
  okruzenje.log(resendStatus === undefined ? { ishod: ishod.vrsta } : { ishod: ishod.vrsta, resendStatus });
  return ishod;
}

// Ishod Upita i status Resend-a (izostaje kad Resend nije pozvan ili nije odgovorio).
async function obradiUpit(
  podaci: FormData,
  okruzenje: Okruzenje,
): Promise<{ ishod: Ishod; resendStatus?: number }> {
  const greske: GreskePoPolju = {};
  const ime = tekst(podaci, "ime");
  if (!ime) greske.ime = "obavezno";
  else if (ime.length > najduze.ime) greske.ime = "predugacko";
  const email = tekst(podaci, "email");
  if (!email) greske.email = "obavezno";
  else if (email.length > najduze.email || !oblikEmaila.test(email)) greske.email = "neispravan";
  const oblast = tekst(podaci, "oblast");
  if (!oblast) greske.oblast = "obavezno";
  else if (!jeIzborOblasti(oblast)) greske.oblast = "nepoznata";
  const poruka = tekst(podaci, "poruka");
  if (!poruka) greske.poruka = "obavezno";
  else if (poruka.length > najduze.poruka) greske.poruka = "predugacko";
  if (Object.keys(greske).length > 0) return { ishod: { vrsta: "nevalidno", greske } };
  const upit: Upit = { ime, email, oblast: oblast as IzborOblasti, poruka };

  // Bez podešavanja nema direktnog slanja, pa Klijent dobija mailto režim.
  const kljuc = okruzenje.kljuc?.trim();
  const posiljalac = okruzenje.posiljalac?.trim();
  const primalac = okruzenje.primalac?.trim();
  if (!kljuc || !posiljalac || !primalac) return { ishod: { vrsta: "nije_podeseno", upit } };

  // Spam se proverava tek ovde, neposredno pre slanja: do tog trenutka bot dobija isti
  // odgovor kao Klijent (greške po polju, mailto režim), pa ne sazna da je otkriven.
  if (jeSpam(podaci)) return { ishod: { vrsta: "spam" } };

  // Jezik stranice dolazi iz skrivenog polja forme; nije nešto što Klijent bira.
  const jezik: Jezik = tekst(podaci, "jezik") === "en" ? "en" : "sr";
  const resendStatus = await zahtevResendu(upit, jezik, { fetch: okruzenje.fetch, kljuc, posiljalac, primalac });
  const prihvaceno = resendStatus !== undefined && resendStatus >= 200 && resendStatus < 300;
  return { ishod: prihvaceno ? { vrsta: "poslato" } : { vrsta: "greska", upit }, resendStatus };
}
