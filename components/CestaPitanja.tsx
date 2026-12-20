import type { Sadrzaj } from "@/content/tip";
import { PojavaPitanja } from "./PojavaSekcije";

// Telo sekcije Česta pitanja (naslov sekcije crta Stranica): četiri pitanja sa
// kratkim odgovorima. Serverska komponenta; klijentski je samo omotač pojave (PojavaPitanja).
// Odgovori se ne sklapaju: kratki su, pa su uvek vidljivi — bez dugmadi i
// aria-expanded stanja, a čitač ekrana do svakog pitanja stiže kao do naslova (h3).
//
// Svako pitanje je tok „pitanje → linija → odgovor”: bela kartica sa pitanjem, narandžasta
// uspravna linija i kartica sa odgovorom, pomerena udesno (pitanje je uz levu ivicu, odgovor
// uz desnu, pa se kartice smenjuju). Linija je na sredini stavke, a sredina pada unutar
// obe kartice. Kad lista uđe u ekran, svaki tok se odvije redom (PojavaPitanja).
// Široki ekran: dve kolone; uski: jedno ispod drugog.
export function CestaPitanja({ sadrzaj }: { sadrzaj: Sadrzaj }) {
  const { pitanja } = sadrzaj.cestaPitanja;

  return (
    <PojavaPitanja>
      {/* role="list": Safari uz list-none skida semantiku liste. */}
      <ul role="list" className="mt-12 grid list-none items-start gap-12 p-0 lg:grid-cols-2 lg:gap-x-16">
        {pitanja.map((stavka) => (
          <li key={stavka.pitanje} data-tok-pitanja className="flex flex-col">
            <div data-tok="pitanje" className="flex w-11/12 gap-3 rounded-2xl bg-white p-5 shadow-meka md:w-4/5 md:p-6">
              {/* Oblačić poruke: ukras, kao oznaka upita. */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="mt-1 size-5 shrink-0 text-accent"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
              </svg>
              <h3 className="text-lg md:text-xl">{stavka.pitanje}</h3>
            </div>
            {/* Narandžasta linija između pitanja i odgovora (ukras); raste od vrha. */}
            <span aria-hidden="true" data-tok="linija" className="mx-auto block h-8 w-0.5 origin-top bg-accent" />
            <div
              data-tok="odgovor"
              className="ml-[8.333%] rounded-2xl border border-olive/15 bg-olive/5 p-5 md:ml-[20%] md:p-6"
            >
              <p className="text-olive/80">{stavka.odgovor}</p>
            </div>
          </li>
        ))}
      </ul>
    </PojavaPitanja>
  );
}
