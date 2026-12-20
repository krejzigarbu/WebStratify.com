"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { transformSaSkrolom, upitBezSmanjenogKretanja } from "./animacija";

// Linija se iscrtava dok vrh liste prolazi tačkom na 65 % visine ekrana do trenutka kad
// dno liste prođe istom tačkom: vrh ispune tako prati istu visinu ekrana.
const tackaEkrana = "65%";
// Isti prelomi kao lg (64rem) i md (48rem) u Tailwind-u: vodoravna linija od lg, uspravna ispod md.
const upitVodoravne = `(min-width: 64rem) and ${upitBezSmanjenogKretanja}`;
const upitUspravne = `(width < 48rem) and ${upitBezSmanjenogKretanja}`;

// Klijentski omotač liste koraka Načina rada (listu renderuje server, kao children) sa
// narandžastom vremenskom linijom koja se iscrtava u skladu sa skrolovanjem kroz listu:
// - od lg vodoravno, iznad kartica; ispod md uspravno, levo uz kartice. Na md (dve
//   kolone) linije nema.
// - Položaj staze (top-1 / left-1, debljina 2 px) i razmaci omotača (lg:pt-10, max-md:pl-8)
//   su osnova za položaj rombova koje crta NacinRada, u svakom koraku: menjaju se zajedno.
// - Motion scroll() (transformSaSkrolom) animira samo transform ispune (scaleX / scaleY),
//   pa se raspored ne menja; vezuje se samo linija koja je prikazana.
// - Početno stanje (prazna linija) je u globals.css, samo uz html[data-js] i bez smanjenog
//   kretanja, pa je i pre hidracije tačno. Bez JS-a i uz smanjeno kretanje (i ako se
//   uključi dok je stranica otvorena) ispuna nema transform, pa je linija cela.
// - Cela linija je dekorativna (aria-hidden).
export function VremenskaLinija({ children }: { children: ReactNode }) {
  const omotac = useRef<HTMLDivElement>(null);
  const vodoravna = useRef<HTMLSpanElement>(null);
  const uspravna = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = omotac.current;
    const ispunaVodoravne = vodoravna.current;
    const ispunaUspravne = uspravna.current;
    if (!element || !ispunaVodoravne || !ispunaUspravne) return;
    const opcije: Parameters<typeof transformSaSkrolom>[3] = {
      target: element,
      offset: [`start ${tackaEkrana}`, `end ${tackaEkrana}`],
    };
    const ugasiVodoravnu = transformSaSkrolom(ispunaVodoravne, ["scaleX(0)", "none"], upitVodoravne, opcije);
    const ugasiUspravnu = transformSaSkrolom(ispunaUspravne, ["scaleY(0)", "none"], upitUspravne, opcije);
    return () => {
      ugasiVodoravnu();
      ugasiUspravnu();
    };
  }, []);

  // Staza (okvir-tamni, ukras) i narandžasta ispuna preko nje; staza (2 px) je centrirana
  // na 0,25rem + 1px od ivice omotača.
  return (
    <div ref={omotac} className="relative mt-12 max-md:pl-8 lg:pt-10">
      <span aria-hidden="true" className="absolute inset-x-0 top-1 hidden h-0.5 bg-okvir-tamni lg:block">
        <span ref={vodoravna} data-ispuna-linije="vodoravna" className="absolute inset-0 origin-left bg-accent" />
      </span>
      <span aria-hidden="true" className="absolute inset-y-0 left-1 w-0.5 bg-okvir-tamni md:hidden">
        <span ref={uspravna} data-ispuna-linije="uspravna" className="absolute inset-0 origin-top bg-accent" />
      </span>
      {children}
    </div>
  );
}
