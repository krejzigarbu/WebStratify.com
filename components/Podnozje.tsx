import Image from "next/image";
import { cacheLife } from "next/cache";
import logo from "@/public/brand/logo-on-dark.svg";
import { firma } from "@/content/firma";
import { drugaVerzija } from "@/content/jezici";
import { kljuceviMenija, kljuceviOblasti, type Sadrzaj } from "@/content/tip";
import { fokus } from "./fokus";
import { LinkIzboraOblasti } from "./LinkIzboraOblasti";
import { osnovaOznake } from "./oznaka";
import { PrekidacJezika } from "./PrekidacJezika";
import { Romb } from "./Romb";

// Domen bez protokola, kako se čita i kuca (npr. "webstratify.com").
const domen = new URL(firma.domen).host;

// Linkovi u kolonama: prigušen krem (cream/80 ima 9,8:1 na olive-deep), narandžast na hover-u,
// zajednički fokus. Visina najmanje 44 px (py), za dodir; kolone su zato bez razmaka između stavki.
const linkKolone = `${fokus} inline-flex min-h-11 items-center text-cream/80 transition-colors hover:text-accent`;
// Naziv kolone: mala oznaka sa rombom, kao oznake sekcija na tamnoj podlozi.
const naslovKolone = `flex items-center gap-2 ${osnovaOznake} text-cream/80`;

// Godina za „©”. Uz cacheComponents se new Date() ne sme čitati direktno pri prerenderu,
// pa je u keširanoj komponenti: stranica ostaje statična, a godina se osvežava jednom dnevno.
async function Godina() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

// Podnožje (tamno, kao Kontakt iznad njega; odvaja ga tanka linija okvir-tamni u širini sadržaja).
// Serverska komponenta; klijentski delovi su samo LinkIzboraOblasti i PrekidacJezika.
//
// - Gore levo: logo (vraća na vrh) i naslov prvog ekrana kao moto.
// - Kolone: Usluge (svaka vodi na formu sa tom oblašću izabranom), linkovi na sekcije
//   (ista sidra kao meni) i Kontakt: email (mailto, istaknut i podvučen narandžastom; može da
//   se označi i kopira), domen kao tekst i SR/EN prekidač.
// - Dole: „© godina ime. Sva prava zadržana.”
// Namerno bez linkova ka društvenim mrežama i spoljnim servisima, i bez podataka koji
// ne postoje u content/ (adresa, telefon, PIB).
export function Podnozje({ sadrzaj }: { sadrzaj: Sadrzaj }) {
  const { sekcije, usluge, zaglavlje, prviEkran, podnozje, jezik } = sadrzaj;
  const idKontakta = sekcije.contact.id;
  const idNavigacije = "podnozje-navigacija";

  return (
    <footer className="bg-olive-deep px-gutter text-cream">
      <div className="mx-auto max-w-content border-t border-okvir-tamni pt-16 pb-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col items-start gap-5 lg:col-span-5">
            <a href="#top" className={`${fokus} flex min-h-12 items-center`}>
              <Image src={logo} alt={firma.ime} className="h-8 w-auto" />
            </a>
            <p className="max-w-xs font-display text-2xl leading-tight font-bold tracking-tight text-balance">
              {prviEkran.naslov}
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-3">
            <p className={naslovKolone}>
              <Romb />
              {sekcije.services.oznaka}
            </p>
            <ul>
              {kljuceviOblasti.map((oblast) => (
                <li key={oblast}>
                  <LinkIzboraOblasti oblast={oblast} idKontakta={idKontakta} className={linkKolone}>
                    {usluge.oblasti[oblast].naslov}
                  </LinkIzboraOblasti>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-labelledby={idNavigacije} className="flex flex-col gap-3 lg:col-span-2">
            <p id={idNavigacije} className={naslovKolone}>
              <Romb />
              {podnozje.naslovNavigacije}
            </p>
            <ul>
              {kljuceviMenija.map((kljuc) => (
                <li key={kljuc}>
                  <a href={`#${sekcije[kljuc].id}`} className={linkKolone}>
                    {zaglavlje.meni[kljuc]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3 lg:col-span-2">
            <p className={naslovKolone}>
              <Romb />
              {sekcije.contact.oznaka}
            </p>
            <ul>
              <li>
                <a
                  href={`mailto:${firma.email}`}
                  className={`${fokus} inline-flex min-h-11 items-center font-bold underline decoration-accent underline-offset-4 transition-colors hover:text-accent`}
                >
                  {firma.email}
                </a>
              </li>
              <li className="flex min-h-11 items-center text-cream/80">{domen}</li>
              <li className="flex min-h-11 items-center gap-3 text-cream/80">
                <span>{podnozje.jezik}:</span>
                <PrekidacJezika
                  verzija={drugaVerzija(jezik)}
                  trenutni={sadrzaj.nazivJezika.oznaka}
                  className={`${fokus} text-cream/60 transition-colors hover:text-accent`}
                />
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-16 border-t border-okvir-tamni pt-8 text-sm text-cream/80">
          © <Godina /> {firma.ime}. {podnozje.prava}
        </p>
      </div>
    </footer>
  );
}
