import Image from "next/image";
import logo from "@/public/brand/logo-on-dark.svg";
import { firma } from "@/content/firma";
import { kljuceviMenija, kljuceviSekcija, type Sadrzaj } from "@/content/tip";
import { drugaVerzija } from "@/content/jezici";
import { AktivnaSekcija } from "./AktivnaSekcija";
import { fokus } from "./fokus";
import { MobilniMeni } from "./MobilniMeni";
import { PrekidacJezika } from "./PrekidacJezika";
import { ZaglavljeSkrol } from "./ZaglavljeSkrol";

// Izgled stavke menija: obična debljina, svetao krem; prelaz na narandžastu na hover-u.
const stavkaMenija = `${fokus} block py-3 text-cream/85 transition-colors hover:text-accent md:py-0`;
// Link na drugi jezik u prekidaču „SR / EN”: prigušen, jer je istaknut trenutni jezik.
const stavkaJezika = `${fokus} block py-3 text-cream/60 transition-colors hover:text-accent md:py-0`;
// Aktivna sekcija (aria-current iz AktivnaSekcija): ispod md narandžast tekst u panelu,
// od md pun krem, uz narandžastu crtu ispod stavke (hover i tada narandžast, kao kod ostalih).
const stavkaSekcije = `${stavkaMenija} aria-[current=location]:text-accent md:aria-[current=location]:text-cream md:aria-[current=location]:hover:text-accent`;

// Pozadina posle skrolovanja (podrazumevano) i providno stanje na vrhu (data-providno).
// Pozadina, zamućenje i donja linija su u sloju ::before, pa prelaz ide samo preko
// opacity (spec: animiraju se samo transform i opacity), a linija ne dodaje visinu
// zaglavlju (visina ostaje token zaglavlje, isti kao scroll-padding-top i pt-zaglavlje).
// Sloj je iza sadržaja (-z-10) unutar zaglavlja: fixed + z-50 je zaseban kontekst slaganja.
const izgledZaglavlja = [
  "fixed inset-x-0 top-0 z-50 px-gutter text-cream",
  "before:absolute before:inset-0 before:-z-10 before:border-b before:border-okvir-tamni before:bg-olive-deep/95 before:backdrop-blur-md",
  "before:transition-opacity before:duration-(--trajanje-kratko) before:ease-ulaz-izlaz data-providno:before:opacity-0",
].join(" ");

// Zaglavlje: logo (vraća na vrh) i meni sa lokalizovanim sidrima sekcija.
// Fiksirano je za vrh, preko sadržaja: prvi ekran se proteže ispod njega (zato ima gornji
// odmak pt-zaglavlje). globals.css (scroll-padding-top) čuva naslov sekcije od prekrivanja
// i daje glatko skrolovanje do sidra; visina reda je token zaglavlje iz globals.css.
//
// Pozadina (ZaglavljeSkrol): na samom vrhu stranice providno, iznad tamnog prvog ekrana;
// posle skrolovanja poluprovidna olive-deep sa zamućenjem i tankom donjom linijom, da meni
// ostane čitljiv i preko krem sekcija (95 % olive-deep i preko krema daje tamnu podlogu).
// Bez JS-a pozadina je uvek tu. Prelaz je kratak; uz smanjeno kretanje ga gasi globals.css.
// Ispod md meni je iza dugmeta (MobilniMeni); od md je u redu sa logom.
// Meni ima svih pet sekcija; poslednja stavka je prekidač „SR / EN” (PrekidacJezika),
// pa je i u zaglavlju i u mobilnom meniju.
// Aktivna sekcija (AktivnaSekcija) se prati posmatranjem sekcija u ekranu: aktivna stavka
// dobija aria-current, a od md ispod nje klizi narandžasta crta.
// Klijentski delovi su samo ZaglavljeSkrol, MobilniMeni, AktivnaSekcija i PrekidacJezika.
export function Zaglavlje({ sadrzaj }: { sadrzaj: Sadrzaj }) {
  const { zaglavlje, sekcije, jezik } = sadrzaj;

  return (
    <ZaglavljeSkrol className={izgledZaglavlja}>
      {/* Isti raspored kao PrviEkran (px-gutter spolja, max-w-content unutra), da se logo poravna sa naslovom. */}
      <div className="mx-auto flex h-zaglavlje max-w-content items-center justify-between">
        {/* "#top" po HTML specifikaciji vodi na vrh stranice. Varijanta loga za tamnu podlogu.
            Logo je visok 32 px, a link najmanje 48 px (spec: 48 px za dodir); zaglavlje je više. */}
        <a href="#top" className={`${fokus} flex min-h-12 items-center`}>
          {/* SVG se ne optimizuje (Next ga servira kakav jeste); eager jer je odmah vidljiv. */}
          <Image src={logo} alt={firma.ime} loading="eager" className="h-8 w-auto" />
        </a>

        <MobilniMeni oznakaMenija={zaglavlje.oznakaMenija} dugmeMenija={zaglavlje.dugmeMenija}>
          <AktivnaSekcija idSekcija={kljuceviSekcija.map((kljuc) => sekcije[kljuc].id)}>
            <ul className="flex flex-col md:flex-row md:items-center md:gap-x-5 lg:gap-x-10">
              {kljuceviMenija.map((kljuc) => (
                <li key={kljuc}>
                  <a
                    href={`#${sekcije[kljuc].id}`}
                    className={stavkaSekcije}
                  >
                    {zaglavlje.meni[kljuc]}
                  </a>
                </li>
              ))}
              {/* Ispod md odvojen crtom od sekcija; od md samo većim razmakom, gurnut udesno. */}
              <li className="mt-2 border-t border-cream/10 pt-2 md:mt-0 md:ml-4 md:border-t-0 md:pt-0 lg:ml-16">
                <PrekidacJezika
                  verzija={drugaVerzija(jezik)}
                  trenutni={sadrzaj.nazivJezika.oznaka}
                  className={stavkaJezika}
                />
              </li>
            </ul>
          </AktivnaSekcija>
        </MobilniMeni>
      </div>
    </ZaglavljeSkrol>
  );
}
