"use client";

import { useEffect, useLayoutEffect, useRef, useState, type FocusEvent, type MouseEvent, type ReactNode } from "react";
import { stagger } from "motion";
import { animate } from "motion/mini";
import { krivaIzlaz, krivaUlazIzlaz, smanjenoKretanje, trajanjeKratko, trajanjeSrednje } from "./animacija";
import { fokus } from "./fokus";

const idStavki = "glavni-meni-stavke";

// Animacija panela: blago spuštanje i bledenje, pa stavke jedna za drugom.
const pomakPanela = "translateY(-0.5rem)";
const pomakStavke = "translateY(-0.25rem)";
// Kašnjenje prve stavke i razmak između stavki (s); kratki, da poslednja stavka ne kasni.
const kasnjenjePrveStavke = 0.05;
const razmakStavki = 0.04;

// "zatvara": meni je zatvoren (aria-expanded=false), ali panel još bledi; tada je inert.
type StanjeMenija = "zatvoren" | "otvoren" | "zatvara";

// Da li je element prikazan (nije display: none, ni on ni preci). Za dugme menija:
// vidljivo je samo ispod md, a od md je panel deo reda zaglavlja.
const vidljiv = (element: HTMLElement | null) => element?.offsetParent != null;

// Vraća elemente na stil iz klasa: Motion posle animacije (i pri prekidu) ostavlja vrednosti u style.
function vratiStilIzKlasa(elementi: Iterable<HTMLElement>) {
  for (const element of elementi) {
    element.style.opacity = "";
    element.style.transform = "";
    element.style.willChange = "";
  }
}

// Klijentski deo zaglavlja (uz ZaglavljeSkrol, AktivnaSekcija i PrekidacJezika): dugme koje ispod md otvara i zatvara meni.
// Stavke (children) renderuje server, pa u klijentski paket ulazi samo ovo ponašanje.
// Od md dugme je skriveno, a stavke su uvek vidljive u redu sa logom.
// Ispod md panel se otvara blagim spuštanjem i bledenjem, stavke se pojavljuju jedna za drugom,
// a zatvaranje je kratko bledenje celog panela. Uz smanjeno kretanje meni se otvara i zatvara odmah.
export function MobilniMeni({
  oznakaMenija,
  dugmeMenija,
  children,
}: {
  /** aria-label za <nav>. */
  oznakaMenija: string;
  /** Naziv dugmeta (vidi Sadrzaj.zaglavlje.dugmeMenija). */
  dugmeMenija: string;
  children: ReactNode;
}) {
  const [stanje, setStanje] = useState<StanjeMenija>("zatvoren");
  const otvoren = stanje === "otvoren";
  const dugme = useRef<HTMLButtonElement>(null);
  const meni = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Zatvaranje je animirano samo ispod md i bez smanjenog kretanja; inače je odmah.
  function zatvori() {
    setStanje(vidljiv(dugme.current) && !smanjenoKretanje() ? "zatvara" : "zatvoren");
  }

  // Animacija prati stanje, pre iscrtavanja (da panel ne bljesne pun pre početka otvaranja).
  // Prekinuta animacija (npr. ponovno otvaranje usred zatvaranja) se zaustavlja u cleanup-u.
  useLayoutEffect(() => {
    const element = panel.current;
    if (!element) return;
    const delovi = [element, ...element.querySelectorAll<HTMLElement>("li")];
    const [, ...stavke] = delovi;

    // Zatvoren meni, ili otvaranje uz smanjeno kretanje: odmah konačno stanje,
    // bez ostataka prekinute animacije.
    if (stanje === "zatvoren" || (stanje === "otvoren" && smanjenoKretanje())) {
      vratiStilIzKlasa(delovi);
      return;
    }

    if (stanje === "otvoren") {
      const trajanje = { duration: trajanjeSrednje, ease: [...krivaIzlaz] as [number, number, number, number] };
      delovi.forEach((deo) => (deo.style.willChange = "transform, opacity"));
      const animacije = [
        animate(element, { opacity: [0, 1], transform: [pomakPanela, "none"] }, trajanje),
        animate(
          stavke,
          { opacity: [0, 1], transform: [pomakStavke, "none"] },
          { ...trajanje, delay: stagger(razmakStavki, { startDelay: kasnjenjePrveStavke }) },
        ),
      ];
      Promise.all(animacije.map((a) => a.finished)).then(() => vratiStilIzKlasa(delovi));
      return () => animacije.forEach((a) => a.stop());
    }

    // Zatvaranje: ceo panel bledi i blago se podiže; stavke ostaju kakve jesu.
    // Širenje ekrana usred zatvaranja ga prekida (panel je tada deo reda zaglavlja).
    const animacija = animate(element, { opacity: 0, transform: pomakPanela }, { duration: trajanjeKratko, ease: [...krivaUlazIzlaz] });
    animacija.finished.then(() => setStanje("zatvoren"));
    function naPromenuSirine() {
      if (!vidljiv(dugme.current)) setStanje("zatvoren");
    }
    window.addEventListener("resize", naPromenuSirine);
    return () => {
      animacija.stop();
      window.removeEventListener("resize", naPromenuSirine);
    };
  }, [stanje]);

  // Dok je meni otvoren:
  // - Escape ga zatvara i vraća fokus na dugme;
  // - dodir van menija ga zatvara (panel inače ostaje preko sadržaja);
  // - prelaz na široki ekran ga zatvara (dugme je tada skriveno), da se ne pojavi već otvoren pri suženju.
  useEffect(() => {
    if (!otvoren) return;
    function naTaster(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      zatvori();
      dugme.current?.focus();
    }
    function naDodir(e: PointerEvent) {
      if (e.target instanceof Node && !meni.current?.contains(e.target)) zatvori();
    }
    function naPromenuSirine() {
      if (!vidljiv(dugme.current)) zatvori();
    }
    document.addEventListener("keydown", naTaster);
    document.addEventListener("pointerdown", naDodir);
    window.addEventListener("resize", naPromenuSirine);
    return () => {
      document.removeEventListener("keydown", naTaster);
      document.removeEventListener("pointerdown", naDodir);
      window.removeEventListener("resize", naPromenuSirine);
    };
  }, [otvoren]);

  // Kad fokus (Tab) napusti meni, panel se zatvara da ne prekriva fokusirani element.
  function naGubitakFokusa(e: FocusEvent<HTMLElement>) {
    if (e.relatedTarget instanceof Node && !e.currentTarget.contains(e.relatedTarget)) zatvori();
  }

  // Izbor stavke zatvara meni; sam link (sidro) vodi na sekciju.
  function naKlik(e: MouseEvent<HTMLDivElement>) {
    if (e.target instanceof Element && e.target.closest("a")) zatvori();
  }

  return (
    <nav ref={meni} aria-label={oznakaMenija} onBlur={naGubitakFokusa}>
      <button
        ref={dugme}
        type="button"
        aria-expanded={otvoren}
        aria-controls={idStavki}
        onClick={() => (otvoren ? zatvori() : setStanje("otvoren"))}
        className={`${fokus} -mr-2.5 flex size-12 items-center justify-center text-cream md:hidden`}
      >
        <span className="sr-only">{dugmeMenija}</span>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {otvoren ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {/* Ispod md: padajući panel ispod zaglavlja (top-full u odnosu na fiksirano zaglavlje).
          Od md: deo reda zaglavlja, bez sopstvene pozadine (pozadinu daje zaglavlje). */}
      <div
        ref={panel}
        id={idStavki}
        onClick={naKlik}
        inert={stanje === "zatvara"}
        className={`${stanje === "zatvoren" ? "hidden" : "block"} absolute inset-x-0 top-full border-y border-cream/10 bg-olive-deep px-gutter pb-4 shadow-lg md:static md:block md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
      >
        {children}
      </div>
    </nav>
  );
}
