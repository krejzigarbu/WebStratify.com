"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { inView } from "motion";
import { animate } from "motion/mini";
import { krivaUlazIzlaz, smanjenoKretanje, trajanjeDugo, transformSaSkrolom, upitBezSmanjenogKretanja } from "./animacija";

// Parallax: od lg i bez smanjenog kretanja (isti prelom kao lg u Tailwind-u, 64rem).
const upitParallaxa = `(min-width: 64rem) and ${upitBezSmanjenogKretanja}`;
// Koliko se slojevi spuste (deo sopstvene visine) dok prvi ekran ne izađe iz ekrana:
// tekst ide gore punom brzinom, slojevi sporije. Višak dole seče overflow-hidden sekcije.
const pomakParallaxa = "25%";
// Svetlosni prelaz kreće kad je bar pola detalja slojeva u ekranu.
const udeoZaSvetlo = 0.5;

// Klijentski omotač detalja slojeva u prvom ekranu (sliku renderuje server, kao children).
// Dekorativan je ceo (aria-hidden). Dodaje:
// - parallax: od lg, Motion scroll() vezan za prolaz sekcije kroz vrh ekrana (u Chrome-u
//   ide preko nativnog ViewTimeline-a, van glavne niti); animira se samo transform;
// - svetlosni prelaz: traka svetla pređe jednom preko narandžastog sloja posle pojave
//   slogana, i ponovo svaki put kad se detalj vrati u ekran. Nema petlje.
// Bez JS-a ili uz smanjeno kretanje ništa se ne pomera; slika je ista.
export function SlojeviPrvogEkrana({ className, children }: { className?: string; children: ReactNode }) {
  const omotac = useRef<HTMLDivElement>(null);
  const svetlo = useRef<HTMLDivElement>(null);

  // Parallax: od trenutka kad vrh sekcije dođe do vrha ekrana dok i dno ne prođe; prati
  // promenu širine i postavke kretanja dok je stranica otvorena.
  useEffect(() => {
    const element = omotac.current;
    const sekcija = element?.closest("section");
    if (!element || !sekcija) return;
    return transformSaSkrolom(element, ["none", `translateY(${pomakParallaxa})`], upitParallaxa, {
      target: sekcija,
      offset: ["start start", "end start"],
    });
  }, []);

  // Svetlosni prelaz.
  useEffect(() => {
    const element = omotac.current;
    const traka = svetlo.current;
    if (!element || !traka) return;
    if (smanjenoKretanje()) return;

    // Prvi put tek kad se slogan pojavi (CSS animacije reči u [data-slogan], globals.css);
    // posle toga je obećanje već ispunjeno i prelaz kreće odmah.
    const slogan = element.closest("section")?.querySelector("[data-slogan]");
    const sloganGotov = Promise.all(
      (slogan?.getAnimations({ subtree: true }) ?? []).map((a) => a.finished),
    ).catch(() => undefined);

    let otkazano = false;
    let vidljivo = false;
    let prelaz: ReturnType<typeof animate> | undefined;

    const pokreni = () => {
      // Prelaz koji je u toku se ne prekida (traka bi skočila nazad), ni pri brzom
      // izlasku i povratku oko praga.
      if (otkazano || !vidljivo || smanjenoKretanje() || prelaz?.state === "running") return;
      traka.style.willChange = "transform";
      // Traka stoji levo van detalja (-left-1/3, širina 1/3) i pređe ga celog.
      prelaz = animate(
        traka,
        { transform: ["none", "translateX(400%)"] },
        { duration: trajanjeDugo, ease: [...krivaUlazIzlaz] },
      );
      prelaz.finished.then(() => (traka.style.willChange = ""));
    };

    const prekini = inView(
      element,
      () => {
        vidljivo = true;
        sloganGotov.then(pokreni);
        return () => {
          vidljivo = false;
        };
      },
      { amount: udeoZaSvetlo },
    );

    return () => {
      otkazano = true;
      prekini();
      prelaz?.cancel();
    };
  }, []);

  return (
    <div ref={omotac} aria-hidden="true" className={className}>
      {children}
      {/* Svetlo: vidi se samo preko narandžastog sloja. Maska je izvedena iz iste slike
          (alfa = udeo narandžaste, layers-detalj-maska.png) i postavljena kao slika
          (cover, desno), pa se poklapa sa slojem na svakoj širini. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:url(/brand/layers-detalj-maska.png)] [mask-position:right] [mask-repeat:no-repeat] [mask-size:cover]">
        <div
          ref={svetlo}
          className="absolute inset-y-0 -left-1/3 w-1/3 bg-linear-to-r from-transparent via-cream/70 to-transparent"
        />
      </div>
    </div>
  );
}
