import type { Sadrzaj } from "@/content/tip";
import { klaseOznake } from "./oznaka";
import { PojavaGrupe } from "./PojavaSekcije";

// Telo sekcije O nama (naslov sekcije crta Stranica): kratko predstavljanje i
// dva tržišta (region, međunarodni klijenti). Serverska komponenta; klijentski
// je samo omotač pojave (PojavaGrupe).
// Za razliku od kartica i kolona u Uslugama i Načinu rada, ovde je tekst sa leve
// strane, a tržišta su kratka lista sa narandžastom crtom sa desne (široki ekran).
// Pojava: istaknuta rečenica i ostatak predstavljanja nastavljaju niz sekcije posle
// naslova (data-pojava, kao uvod u drugim sekcijama); tržišta su zasebna grupa
// (data-pojava-clan), da na uskom ekranu, gde su ispod teksta, ne uđu dok su van ekrana.
export function ONama({ sadrzaj }: { sadrzaj: Sadrzaj }) {
  const { predstavljanje, naslovTrzista, trzista } = sadrzaj.oNama;
  const [istaknut, ...ostali] = predstavljanje;

  return (
    <div className="mt-6 grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
      <div className="max-w-2xl">
        {/* Istaknuta rečenica: krupna, u fontu naslova (nije naslov, pa je p). */}
        <p
          data-pojava
          className="font-display text-2xl leading-snug font-bold tracking-tight text-balance md:text-3xl"
        >
          {istaknut}
        </p>
        {ostali.map((pasus) => (
          <p key={pasus} data-pojava className="mt-6 text-lg text-olive/80">
            {pasus}
          </p>
        ))}
      </div>

      <PojavaGrupe>
        <h3 data-pojava-clan className={klaseOznake}>
          {naslovTrzista}
        </h3>
        {/* role="list": Safari uz list-none skida semantiku liste.
            Narandžasta crta (3 px, da bude jasno vidljiva) je ukras: naziv tržišta nosi
            sadržaj, pa crta nema zahtev za kontrast (narandžasta na kremu ima 2,7:1). */}
        <ul role="list" className="mt-6 list-none space-y-8 p-0">
          {trzista.map((trziste) => (
            <li key={trziste.naziv} data-pojava-clan className="border-l-[3px] border-accent pl-5">
              <p className="font-display text-xl font-bold md:text-2xl">{trziste.naziv}</p>
              <p className="mt-1 text-olive/80">{trziste.opis}</p>
            </li>
          ))}
        </ul>
      </PojavaGrupe>
    </div>
  );
}
