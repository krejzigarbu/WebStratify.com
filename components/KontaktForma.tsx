"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { Jezik, Sadrzaj } from "@/content/tip";
import { posaljiUpitAkcija, type StanjeForme } from "@/lib/upit/akcija";
import { dogadjajIzboraOblasti, izborIzUrla } from "@/lib/upit/preizborOblasti";
import { mailto, teloMejla } from "@/lib/upit/mailto";
import { dugmeGlavnoKrem, dugmeSporednoKrem, osnovaDugmeta, StrelicaDugmeta } from "./dugme";
import {
  najduze,
  poljeProteklo,
  poljeMamac,
  type IzborOblasti,
  type PoljeUpita,
  type Upit,
} from "@/lib/upit/posaljiUpit";

// id kontrole polja i id njene poruke o grešci (veza za label i aria-describedby).
const idPolja = (polje: PoljeUpita) => `kontakt-${polje}`;
const idGreske = (polje: PoljeUpita) => `kontakt-${polje}-greska`;

const klaseLinka =
  "font-bold underline decoration-accent underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive";

// Glavno dugme (pilula iz components/dugme.tsx, varijanta za krem karticu): slanje Upita,
// a u mailto režimu otvaranje mejl aplikacije.
const klasePrimarnog = `${osnovaDugmeta} ${dugmeGlavnoKrem}`;

// Okvir olive/60: ivica polja treba kontrast 3:1 prema kremu oko polja (ima 3,2:1; olive/30 je imao 1,6:1).
const klasePolja =
  "mt-2 block w-full rounded-md border border-olive/60 bg-white px-4 py-3 text-olive-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive aria-invalid:border-error";

// Kontakt forma: šalje Upit Server Action-u i prikazuje greške po polju, a kod ishoda
// nije_podeseno ili greska mailto režim (MailtoRezim).
// Proveru radi server (modul „pošalji Upit”); noValidate gasi poruke pregledača,
// koje bi bile na jeziku pregledača, a ne stranice. Greška je uz polje i povezana
// sa njim (aria-describedby, aria-invalid); posle odgovora fokus ide na prvo pogrešno polje.
// Upisano ostaje u poljima posle slanja (vidi naSlanje), da Klijent može da ispravi
// ili pokuša ponovo; prazne se tek kad je Upit poslat.
export function KontaktForma({
  jezik,
  tekstovi,
  oblasti,
  email,
}: {
  /** Jezik stranice; ide uz Upit u skrivenom polju, da agencija zna kako da odgovori. */
  jezik: Jezik;
  tekstovi: Sadrzaj["kontakt"];
  /** Izbori u listi oblasti, ovim redom: tri Oblasti saradnje, pa „preporuka”. */
  oblasti: { vrednost: IzborOblasti; naziv: string }[];
  /** Javna adresa agencije (content/firma). */
  email: string;
}) {
  const [ishod, akcija, salje] = useActionState(posaljiUpitAkcija, null);
  const forma = useRef<HTMLFormElement>(null);
  const izborOblasti = useRef<HTMLSelectElement>(null);
  // true od klika na „Pošalji” do kraja slanja. `salje` postaje true tek posle
  // sledećeg renderovanja, pa bi drugi klik u istom trenutku poslao drugi Upit.
  const uToku = useRef(false);
  const greske = ishod?.vrsta === "nevalidno" ? ishod.greske : {};

  useEffect(() => {
    if (!salje) uToku.current = false;
  }, [salje]);

  useEffect(() => {
    if (ishod?.vrsta === "nevalidno") forma.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    if (ishod?.vrsta === "poslato") forma.current?.reset();
  }, [ishod]);

  // Preizbor oblasti iz linka „Zanima me ova usluga” (?oblast=…): pri učitavanju i kad
  // link promeni URL bez učitavanja (tada i fokus ide na listu). Lista ostaje
  // nekontrolisana, pa Klijent i dalje bira slobodno; nepoznata vrednost ne menja ništa.
  useEffect(() => {
    function izaberi(fokusiraj: boolean) {
      const izbor = izborIzUrla(window.location.search);
      const lista = izborOblasti.current;
      if (!izbor || !lista) return;
      lista.value = izbor;
      if (fokusiraj) lista.focus({ preventScroll: true });
    }
    izaberi(false);
    const naIzbor = () => izaberi(true);
    window.addEventListener(dogadjajIzboraOblasti, naIzbor);
    return () => window.removeEventListener(dogadjajIzboraOblasti, naIzbor);
  }, []);

  const { porukaIshoda, neposlatUpit, kvacica } = prikazIshoda(ishod, tekstovi);

  // Naziv izabrane oblasti na jeziku stranice, za tekst mejla.
  function nazivNaJezikuStranice(vrednost: IzborOblasti): string {
    return oblasti.find((o) => o.vrednost === vrednost)?.naziv ?? vrednost;
  }

  // Poruka o grešci za polje, na jeziku stranice; undefined ako je polje ispravno.
  function greska<P extends PoljeUpita>(polje: P): string | undefined {
    const kljuc = greske[polje];
    return kljuc ? (tekstovi.greske[polje] as Record<string, string>)[kljuc] : undefined;
  }

  // React posle akcije zadate kroz action={...} prazni formu, pa bi Klijent izgubio
  // upisano (i izbor oblasti). Posle hidracije akcija se zato poziva ovde, bez pražnjenja.
  // action={akcija} ostaje samo za slanje pre hidracije: tada se forma isprazni, ali
  // greške i ishod se ipak prikažu.
  // Uz Upit ide i vreme od učitavanja stranice (provera brzog slanja na serveru).
  function naSlanje(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (uToku.current) return;
    uToku.current = true;
    const podaci = new FormData(e.currentTarget);
    podaci.set(poljeProteklo, String(Math.round(performance.now())));
    startTransition(() => akcija(podaci));
  }

  // Zajednički atributi polja: ime u FormData i veza sa oznakom i greškom.
  function atributi(polje: PoljeUpita) {
    const imaGresku = greska(polje) !== undefined;
    return {
      id: idPolja(polje),
      name: polje,
      "aria-invalid": imaGresku,
      "aria-describedby": imaGresku ? idGreske(polje) : undefined,
    };
  }

  return (
    <form ref={forma} action={akcija} onSubmit={naSlanje} noValidate className="grid gap-6 sm:grid-cols-2">
      <input type="hidden" name="jezik" value={jezik} />
      {/* Polje-mamac (honeypot): van ekrana, skriveno od čitača ekrana i van redosleda
          tastature. Ne koristi display:none, jer ga neki botovi zato preskaču. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <input type="text" name={poljeMamac} tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <Polje polje="ime" oznaka={tekstovi.polja.ime} greska={greska("ime")}>
        <input {...atributi("ime")} type="text" autoComplete="name" maxLength={najduze.ime} className={klasePolja} />
      </Polje>

      <Polje polje="email" oznaka={tekstovi.polja.email} greska={greska("email")}>
        <input
          {...atributi("email")}
          type="email"
          autoComplete="email"
          maxLength={najduze.email}
          className={klasePolja}
        />
      </Polje>

      <Polje polje="oblast" oznaka={tekstovi.polja.oblast} greska={greska("oblast")} siroko>
        <select ref={izborOblasti} {...atributi("oblast")} className={klasePolja}>
          <option value="">{tekstovi.izaberiOblast}</option>
          {oblasti.map(({ vrednost, naziv }) => (
            <option key={vrednost} value={vrednost}>
              {naziv}
            </option>
          ))}
        </select>
      </Polje>

      <Polje polje="poruka" oznaka={tekstovi.polja.poruka} greska={greska("poruka")} siroko>
        <textarea {...atributi("poruka")} rows={6} maxLength={najduze.poruka} className={klasePolja} />
      </Polje>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={salje}
          className={`${klasePrimarnog} disabled:opacity-60`}
        >
          {tekstovi.dugme}
          <StrelicaDugmeta />
        </button>

        {/* Najavljuje se čitačima ekrana. Nikad ne kaže da je Upit poslat kad nije;
            kvačica stoji samo uz „poslato” (nikad u mailto režimu ni uz grešku). Dok se šalje
            sledeći Upit, kvačice nema, pa se posle novog „poslato” ponovo iscrta. */}
        <p role="status" className="mt-4 flex items-center gap-3">
          {kvacica && !salje && <Kvacica />}
          {porukaIshoda}
        </p>
        {neposlatUpit && (
          <MailtoRezim
            key={JSON.stringify(neposlatUpit)}
            tekstovi={tekstovi.mailto}
            email={email}
            telo={teloMejla({ ...neposlatUpit, oblast: nazivNaJezikuStranice(neposlatUpit.oblast) }, tekstovi.mailto.mejl)}
          />
        )}
      </div>
    </form>
  );
}

// Šta forma prikazuje ispod dugmeta za dati ishod: poruku (role="status"), kvačicu samo
// uz „poslato” i, kad Upit nije poslat, sam Upit za mailto i kopiranje.
// „Poslato” samo kad je Resend prihvatio Upit.
function prikazIshoda(
  ishod: StanjeForme,
  tekstovi: Sadrzaj["kontakt"],
): { porukaIshoda: string | null; neposlatUpit: Upit | null; kvacica: boolean } {
  switch (ishod?.vrsta) {
    case "poslato":
      return { porukaIshoda: tekstovi.poslato, neposlatUpit: null, kvacica: true };
    case "greska":
      return { porukaIshoda: tekstovi.greskaSlanja, neposlatUpit: ishod.upit, kvacica: false };
    case "nije_podeseno":
      return { porukaIshoda: tekstovi.mailto.objasnjenje, neposlatUpit: ishod.upit, kvacica: false };
    default:
      // nevalidno (greške su uz polja) ili još nije slato.
      return { porukaIshoda: null, neposlatUpit: null, kvacica: false };
  }
}

// Oznaka, kontrola i greška jednog polja; kontrola dobija id-jeve preko atributi() u formi.
function Polje({
  polje,
  oznaka,
  greska,
  siroko = false,
  children,
}: {
  polje: PoljeUpita;
  oznaka: string;
  greska: string | undefined;
  /** Polje zauzima obe kolone na širem ekranu. */
  siroko?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={siroko ? "sm:col-span-2" : undefined}>
      <label htmlFor={idPolja(polje)} className="font-bold">
        {oznaka}
      </label>
      {children}
      {greska && (
        <p id={idGreske(polje)} className="mt-2 text-sm font-bold text-error">
          {greska}
        </p>
      )}
    </div>
  );
}

// Mailto režim (nije_podeseno ili greska): Upit nije poslat, pa Klijent dobija mejl sa već upisanim tekstom (mailto)
// i dugme za kopiranje istog teksta. Objašnjenje ispisuje forma, u svom role="status".
// key je sadržaj Upita: izmenjen Upit briše potvrdu kopiranja od prethodnog teksta.
function MailtoRezim({
  tekstovi,
  email,
  telo,
}: {
  tekstovi: Sadrzaj["kontakt"]["mailto"];
  /** Javna adresa agencije: primalac mejla. */
  email: string;
  telo: string;
}) {
  const [kopiranje, setKopiranje] = useState<"kopirano" | "neuspelo" | null>(null);

  async function kopiraj() {
    try {
      await navigator.clipboard.writeText(telo);
      setKopiranje("kopirano");
    } catch {
      setKopiranje("neuspelo");
    }
  }

  return (
    <div className="mt-4">
      <div className="flex flex-wrap gap-4">
        <a
          href={mailto(email, tekstovi.mejl.naslov, telo)}
          className={klasePrimarnog}
        >
          {tekstovi.otvori}
          <StrelicaDugmeta />
        </a>
        {/* Bez strelice: kopiranje ne vodi nikuda. */}
        <button type="button" onClick={kopiraj} className={`${osnovaDugmeta} ${dugmeSporednoKrem}`}>
          {tekstovi.kopiraj}
        </button>
      </div>
      <p role="status" className="mt-4">
        {kopiranje && (
          <>
            {kopiranje === "kopirano" ? tekstovi.kopirano : tekstovi.kopiranjeNeuspelo}{" "}
            <a href={`mailto:${email}`} className={klaseLinka}>
              {email}
            </a>
            .
          </>
        )}
      </p>
    </div>
  );
}

// Kvačica uz potvrdu slanja (sopstveni SVG, dekorativna: poruka pored nje kaže da je Upit
// poslat). Potez se iscrta jednom (animate-iscrtavanje-kvacice, globals.css), kad se kvačica
// pojavi; uz smanjeno kretanje je odmah cela. Tamna kvačica na narandžastom krugu ima 5,3:1;
// sam krug na kremu ima 2,7:1, ali je ukras (sadržaj nosi poruka).
function Kvacica() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className="size-8 shrink-0">
      <circle cx="12" cy="12" r="12" className="fill-accent" />
      <path
        d="M7 12.5 10.5 16 17 8.5"
        pathLength={1}
        strokeDasharray={1}
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-olive-deep motion-safe:animate-iscrtavanje-kvacice"
      />
    </svg>
  );
}
