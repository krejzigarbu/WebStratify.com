import { firma } from "@/content/firma";
import { fokus } from "./fokus";

// Domen bez protokola, kako se čita i kuca (npr. "webstratify.com").
const domen = new URL(firma.domen).host;

// Ime podeljeno kao u logu: „Web” i „Stratify” (drugi deo je narandžast).
const granicaImena = "Web".length;
const deoImenaKrem = firma.ime.slice(0, granicaImena);
const deoImenaAkcent = firma.ime.slice(granicaImena);

// Podnožje: ime agencije, domen i javni email, sve iz podataka o firmi (content/firma).
// Isto na oba jezika, pa ne prima sadržaj. Serverska komponenta, bez klijentskog JS-a.
// Namerno bez linkova ka društvenim mrežama i spoljnim servisima.
//
// Tamno, kao Kontakt iznad njega, pa ga od Kontakta odvaja tanka linija (okvir-tamni, ukras)
// u širini sadržaja. Ime je u fontu naslova, obojeno kao u logu („Stratify” narandžasto).
// cream/80 (domen) ima 9,8:1 na olive-deep.
// Email je mailto link; tekst se može označiti i kopirati (bez user-select: none i bez
// skraćivanja). Fokus je zajednički narandžasti okvir (fokus), hover narandžast tekst;
// visina linka je najmanje 48 px, za dodir.
export function Podnozje() {
  return (
    <footer className="bg-olive-deep px-gutter text-cream">
      <div className="mx-auto flex max-w-content flex-col gap-6 border-t border-okvir-tamni py-12 md:flex-row md:items-center md:justify-between">
        <p className="flex flex-col gap-1">
          <span className="font-display text-3xl font-bold tracking-tight">
            {/* Kao u logu: „Web” krem, „Stratify” narandžasto. Čitač ekrana i dalje čita jednu reč. */}
            {deoImenaKrem}
            <span className="text-accent">{deoImenaAkcent}</span>
          </span>{" "}
          {/* Razmak iznad se u flex rasporedu ne vidi, ali razdvaja ime i domen u tekstu koji čita čitač ekrana. */}
          <span className="text-sm text-cream/80">{domen}</span>
        </p>
        <p>
          <a
            href={`mailto:${firma.email}`}
            className={`${fokus} inline-flex min-h-12 items-center font-bold underline decoration-accent underline-offset-4 transition-colors hover:text-accent`}
          >
            {firma.email}
          </a>
        </p>
      </div>
    </footer>
  );
}
