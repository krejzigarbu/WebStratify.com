import type { Sadrzaj } from "@/content/tip";
import { KarticaSaNagibom } from "./KarticaSaNagibom";
import { PojavaGrupe } from "./PojavaSekcije";
import { RedniBroj } from "./RedniBroj";
import { Romb } from "./Romb";
import { VremenskaLinija } from "./VremenskaLinija";

// Telo sekcije Način rada (naslov sekcije crta Stranica): uvod i četiri numerisana
// koraka saradnje, kao kartice na tamnoj podlozi (podloga iz Stranica). Serverska
// komponenta; klijentski su samo omotač nagiba kartice (KarticaSaNagibom), omotač
// pojave (PojavaGrupe) i vremenska linija (VremenskaLinija).
// Raspored: četiri kolone na širokom ekranu, dve na srednjem, jedna na uskom.
// Kontrast: cream/80 ima 8,5:1 na površini kartice (povrsina-tamna), krem naslov i broj 12,5:1.
// Okvir kartice (okvir-tamni) je ukras, bez zahteva za kontrast.
export function NacinRada({ sadrzaj }: { sadrzaj: Sadrzaj }) {
  const { uvod, koraci } = sadrzaj.nacinRada;

  return (
    <>
      <p data-pojava className="mt-6 max-w-2xl text-lg text-cream/80">{uvod}</p>

      {/* Kartice ulaze jedna za drugom kad lista uđe u ekran (data-pojava-clan); linija i
          rombovi su izvan pojave, a linija se iscrtava sa skrolom. */}
      <VremenskaLinija>
        <PojavaGrupe>
          {/* role="list": Safari uz list-none skida semantiku liste. Broj je vizuelni, ol ga već nosi. */}
          <ol role="list" className="grid list-none gap-6 p-0 md:grid-cols-2 lg:grid-cols-4">
            {koraci.map((korak, indeks) => (
              // li drži romb vremenske linije i član pojave; član pojave (nosi transform
              // pojave) sadrži karticu sa nagibom, da se dva transform-a ne sudare. Romb je
              // izvan člana pojave, pa od početka stoji na liniji. flex: kartice u redu su
              // iste visine.
              <li key={indeks} className="relative flex">
                {/* Romb na vremenskoj liniji (VremenskaLinija), poravnat sa brojem; Romb je
                    0,7em, uz text-base 0,7rem (pola: 0,35rem). Pomaci slede iz staze linije
                    (centar 0,25rem + 1px od ivice omotača), razmaka omotača (pl-8, lg:pt-10),
                    okvira i p-6 kartice i visine broja (text-5xl, leading-none):
                    - ispod md levo od kartice, u visini sredine broja (1px + 1,5rem + 1,5rem);
                    - od lg na liniji iznad kartice, na početku broja (1px + 1,5rem).
                    Ukras; na md linije nema. */}
                <Romb className="absolute top-[calc(2.65rem+1px)] -left-[calc(2.1rem-1px)] text-base md:hidden lg:-top-[calc(2.6rem-1px)] lg:left-[calc(1.5rem+1px)] lg:block" />
                <div data-pojava-clan className="flex flex-1">
                  <KarticaSaNagibom
                    senka="tamna"
                    className="flex flex-1 flex-col rounded-2xl border border-okvir-tamni bg-povrsina-tamna p-6"
                  >
                    <RedniBroj indeks={indeks} />
                    <h3 className="mt-6 text-xl">{korak.naslov}</h3>
                    <p className="mt-2 text-cream/80">{korak.opis}</p>
                  </KarticaSaNagibom>
                </div>
              </li>
            ))}
          </ol>
        </PojavaGrupe>
      </VremenskaLinija>
    </>
  );
}
