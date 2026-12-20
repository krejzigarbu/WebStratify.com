"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { inView, stagger } from "motion";
import { animate } from "motion/mini";
import { krivaIzlaz, krivaUlazIzlaz, smanjenoKretanje, trajanjeSrednje } from "./animacija";

// Margina za inView: pojava kreće kad vrh omotača pređe donjih 15 % ekrana. Margina,
// a ne udeo omotača u ekranu: duge sekcije (Usluge na telefonu) bi inače krenule
// tek kad oznaka i naslov već prođu.
const marginaOkidaca = "0px 0px -15% 0px";
// Razmak između elemenata u nizu (s).
const razmakPojave = 0.12;

type StanjePojave = "ceka" | "u-toku" | "gotovo";

// Pokrenuta pojava: delovi koji se animiraju (dobijaju will-change dok traje) i kontrola.
// cancel, a ne stop: stop zove commitStyles, koji baca grešku na skrivenom elementu.
type Pokretanje = { delovi: HTMLElement[]; finished: Promise<unknown>; cancel: () => void };

// Samo krajnje vrednosti: početne Motion čita iz skrivenog stanja u globals.css,
// pa pomak i providnost nisu zapisani na dva mesta.
const vidljivo = { opacity: 1, transform: "none" };

// Pokretanje „jedan za drugim”: delovi po selektoru, sa razmakom razmakPojave.
function nizom(selektor: string) {
  return (omotac: HTMLElement): Pokretanje => {
    const delovi = [...omotac.querySelectorAll<HTMLElement>(selektor)];
    const animacija = animate(delovi, vidljivo, {
      duration: trajanjeSrednje,
      ease: [...krivaIzlaz],
      delay: stagger(razmakPojave),
    });
    return { delovi, finished: animacija.finished, cancel: () => animacija.cancel() };
  };
}

const pokreniSekciju = nizom("[data-pojava]");
const pokreniGrupu = nizom("[data-pojava-clan]");

// Pojava (reveal + stagger) delova unutar omotača, svaki put kad omotač uđe u ekran.
// Kad omotač ceo izađe iz ekrana, delovi se vrate u skriveno stanje (dok se ne vide,
// pa nema skoka), a pri sledećem ulasku pojava kreće ispočetka.
// Stanje je u data atributu omotača (atributStanja, StanjePojave); skriveno početno
// stanje i rezerva za spor JS su u globals.css, samo uz html[data-js] i bez smanjenog
// kretanja. Uz smanjeno kretanje omotač odmah prelazi u "gotovo", bez animacije.
// Vraća ref za omotač.
function usePonovljivaPojava(
  atributStanja: "pojavaSekcije" | "pojavaGrupe" | "pojavaPitanja",
  pokreni: (omotac: HTMLElement) => Pokretanje,
) {
  const omotac = useRef<HTMLDivElement>(null);

  // Pre iscrtavanja:
  // - data-js ponovo, jer ga Strict Mode u razvoju briše sa <html> (u produkciji ne menja ništa);
  // - data-pojava-aktivna: klijentski kod je stigao, pa CSS rezerva za spor JS više ne važi.
  useLayoutEffect(() => {
    document.documentElement.setAttribute("data-js", "");
    document.documentElement.setAttribute("data-pojava-aktivna", "");
  }, []);

  useEffect(() => {
    const element = omotac.current;
    if (!element) return;
    const postavi = (stanje: StanjePojave) => (element.dataset[atributStanja] = stanje);
    if (smanjenoKretanje()) {
      postavi("gotovo");
      return;
    }

    let animacija: Pokretanje | undefined;
    // Delovi poslednje pojave: Motion im na kraju upiše krajnje vrednosti inline.
    let animirani: HTMLElement[] = [];

    // Ulazak (uz marginu okidača): pojava kreće ako omotač čeka.
    const prekiniUlazak = inView(
      element,
      () => {
        if (element.dataset[atributStanja] === "ceka") {
          // Smanjeno kretanje uključeno dok je stranica otvorena: bez animacije.
          if (smanjenoKretanje()) {
            postavi("gotovo");
          } else {
            postavi("u-toku");
            const pokrenuta = pokreni(element);
            animacija = pokrenuta;
            animirani = pokrenuta.delovi;
            // will-change samo dok animacija traje.
            pokrenuta.delovi.forEach((deo) => (deo.style.willChange = "transform, opacity"));
            pokrenuta.finished.then(() => {
              if (animacija !== pokrenuta) return; // u međuvremenu vraćena u skriveno stanje
              animacija = undefined;
              postavi("gotovo");
              pokrenuta.delovi.forEach((deo) => (deo.style.willChange = ""));
            });
          }
        }
        // Povratna funkcija (prazna) drži posmatranje, pa okidač radi i pri sledećem ulasku.
        return () => {};
      },
      { margin: marginaOkidaca },
    );

    // Izlazak (bez margine): tek kad omotač ceo izađe iz ekrana, vrati ga u skriveno stanje.
    const prekiniIzlazak = inView(element, () => () => {
      if (smanjenoKretanje()) return;
      animacija?.cancel();
      animacija = undefined;
      animirani.forEach((deo) => {
        deo.style.opacity = "";
        deo.style.transform = "";
        deo.style.willChange = "";
      });
      animirani = [];
      postavi("ceka");
    });

    return () => {
      prekiniUlazak();
      prekiniIzlazak();
      animacija?.cancel();
    };
  }, [atributStanja, pokreni]);

  return omotac;
}

// Klijentski omotač sadržaja sekcije. Decu renderuje server; ovde je samo ponašanje.
// Elementi označeni sa data-pojava (oznaka, naslov, uvod) pojavljuju se jedan za drugim
// svaki put kad sekcija uđe u ekran, a romb u oznaci se blago okrene (globals.css).
// Bez JS-a ili uz smanjeno kretanje sadržaj je odmah vidljiv.
export function PojavaSekcije({ className, children }: { className?: string; children: ReactNode }) {
  const omotac = usePonovljivaPojava("pojavaSekcije", pokreniSekciju);

  return (
    <div ref={omotac} data-pojava-sekcije={"ceka" satisfies StanjePojave} className={className}>
      {children}
    </div>
  );
}

// Stagger grupa unutar sekcije (npr. kartice usluga): elementi označeni sa data-pojava-clan
// ulaze jedan za drugim kad sama grupa uđe u ekran, a ne kad uđe sekcija (inače bi se
// kartice ispod dugog uvoda pojavile dok su još van ekrana). Odvojen atribut (ne
// data-pojava), da ih pojava sekcije ne pokupi u svoj niz. Isto ponašanje bez JS-a i uz
// smanjeno kretanje.
export function PojavaGrupe({ className, children }: { className?: string; children: ReactNode }) {
  const omotac = usePonovljivaPojava("pojavaGrupe", pokreniGrupu);

  return (
    <div ref={omotac} data-pojava-grupe={"ceka" satisfies StanjePojave} className={className}>
      {children}
    </div>
  );
}

// Razmak između početaka susednih pitanja (s); pitanja se preklapaju, da niz ne traje dugo.
const razmakPitanja = 0.35;

// Tok jednog pitanja, kao u nizu „upit → linija → odgovor”: pitanje izroni, narandžasta
// linija izraste naniže od pitanja, pa se odgovor spusti na svoje mesto ispod nje.
// Kašnjenja (s) su od početka pitanja.
function pokreniPitanja(omotac: HTMLElement): Pokretanje {
  const stavke = [...omotac.querySelectorAll<HTMLElement>("[data-tok-pitanja]")];
  const delovi: HTMLElement[] = [];
  const animacije = stavke.flatMap((stavka, indeks) => {
    const pocetak = indeks * razmakPitanja;
    const deo = (uloga: string) => stavka.querySelector<HTMLElement>(`[data-tok="${uloga}"]`);
    const [pitanje, linija, odgovor] = [deo("pitanje"), deo("linija"), deo("odgovor")];
    if (!pitanje || !linija || !odgovor) return [];
    delovi.push(pitanje, linija, odgovor);
    return [
      animate(pitanje, vidljivo, { duration: 0.5, ease: [...krivaIzlaz], delay: pocetak }),
      animate(linija, { transform: "none" }, { duration: 0.35, ease: [...krivaUlazIzlaz], delay: pocetak + 0.4 }),
      animate(odgovor, vidljivo, { duration: 0.5, ease: [...krivaIzlaz], delay: pocetak + 0.7 }),
    ];
  });
  return {
    delovi,
    finished: Promise.all(animacije.map((a) => a.finished)),
    cancel: () => animacije.forEach((a) => a.cancel()),
  };
}

// Omotač liste Čestih pitanja: kad lista uđe u ekran, svako pitanje (data-tok-pitanja)
// prođe svoj tok (pokreniPitanja), a pitanja kreću jedno za drugim. Delovi su označeni sa
// data-tok="pitanje" | "linija" | "odgovor"; skriveno stanje je u globals.css.
// Isto ponašanje bez JS-a i uz smanjeno kretanje: sve je odmah vidljivo.
export function PojavaPitanja({ className, children }: { className?: string; children: ReactNode }) {
  const omotac = usePonovljivaPojava("pojavaPitanja", pokreniPitanja);

  return (
    <div ref={omotac} data-pojava-pitanja={"ceka" satisfies StanjePojave} className={className}>
      {children}
    </div>
  );
}
