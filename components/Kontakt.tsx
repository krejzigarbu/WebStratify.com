import { firma } from "@/content/firma";
import { nazivOblasti, type Sadrzaj } from "@/content/tip";
import { izboriOblasti } from "@/lib/upit/posaljiUpit";
import { fokus } from "./fokus";
import { KontaktForma } from "./KontaktForma";

// Telo sekcije Kontakt (naslov sekcije crta Stranica): uvod, forma za Upit i javna
// email adresa. Serverska komponenta; klijentski je samo KontaktForma, koja dobija
// samo tekstove koji su joj potrebni.
// Email je mailto link, uvek vidljiv i izvan forme; tekst se može označiti i kopirati.
// Sekcija je tamna (podloga iz Stranica), a forma stoji na krem kartici, pa polja, greške
// i poruke zadržavaju boje proverene na kremu. Senka kartice je crna shadow-meka-tamna-lg,
// jer se senke boje olive-deep na tamnoj podlozi ne vide.
export function Kontakt({ sadrzaj }: { sadrzaj: Sadrzaj }) {
  const { kontakt } = sadrzaj;
  // Iste vrednosti koje prihvata modul „pošalji Upit”, ovim redom.
  const oblasti = izboriOblasti.map((vrednost) => ({
    vrednost,
    naziv: nazivOblasti(sadrzaj, vrednost),
  }));

  return (
    <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
      <div>
        <p data-pojava className="max-w-prose text-lg text-cream/80">{kontakt.uvod}</p>
        <p className="mt-6">
          {kontakt.emailUvod}{" "}
          <a
            href={`mailto:${firma.email}`}
            className={`${fokus} font-bold underline decoration-accent underline-offset-4 transition-colors hover:text-accent`}
          >
            {firma.email}
          </a>
        </p>
      </div>

      <div className="rounded-lg bg-cream p-6 text-olive-deep shadow-meka-tamna-lg sm:p-8">
        <KontaktForma jezik={sadrzaj.jezik} tekstovi={kontakt} oblasti={oblasti} email={firma.email} />
      </div>
    </div>
  );
}
