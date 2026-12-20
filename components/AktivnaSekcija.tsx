"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate } from "motion/mini";
import { krivaIzlaz, smanjenoKretanje, trajanjeSrednje } from "./animacija";

// Vodoravna linija preko ekrana (udeo visine od vrha) po kojoj se bira aktivna sekcija:
// aktivna je ona koja tu liniju preseca. Ispod zaglavlja i scroll-padding-top-a, pa je
// sekcija na koju vodi sidro odmah aktivna; dovoljno visoko da se promena desi dok je
// naslov nove sekcije u gornjem delu ekrana.
const udeoLinije = 0.35;
// Isti udeo kao rootMargin posmatrača: koren svodi na liniju nulte visine, pa posmatrač
// javlja tačno kad ivica sekcije pređe liniju.
const linijaPosmatranja = `-${udeoLinije * 100}% 0px -${100 - udeoLinije * 100}% 0px`;
// Razmak narandžaste crte od dna teksta stavke (px).
const razmakCrte = 6;

// Klijentski deo zaglavlja: posmatrač aktivne sekcije. Stavke (children) renderuje server.
// Aktivna stavka dobija aria-current="location" (i boju iz klasa u Zaglavlje), a od md ispod
// nje klizi narandžasta crta. Crta se pomera samo preko transform i opacity.
//
// - U prvom ekranu (iznad prve sekcije) nijedna stavka nije aktivna.
// - Sekcija bez stavke u meniju je aktivna (sada nema takve), pa crta tada nestaje.
// - Kad je podnožje u ekranu, aktivna je poslednja sekcija: kratka poslednja sekcija možda
//   nikad ne stigne do linije, a skok na njeno sidro završava na dnu stranice.
// - Uz smanjeno kretanje crta skače bez klizanja i bledenja.
// Bez JS-a nema ni crte ni aria-current; meni radi kao običan spisak sidara.
export function AktivnaSekcija({ idSekcija, children }: {
  /** Id-jevi svih sekcija stranice, redom (i onih bez stavke u meniju). */
  idSekcija: readonly string[];
  children: ReactNode;
}) {
  const omotac = useRef<HTMLDivElement>(null);
  const crtaRef = useRef<HTMLSpanElement>(null);
  // Zavisnost efekta je tekst, ne niz: novi RSC prikaz daje novi niz istih id-jeva, a posmatrači
  // ne treba da se ruše i prave ponovo (aria-current bi na trenutak nestao).
  const idjevi = idSekcija.join(" ");

  useEffect(() => {
    const meni = omotac.current;
    const crta = crtaRef.current;
    if (!meni || !crta) return;

    const sekcije = idjevi
      .split(" ")
      .map((id) => document.getElementById(id))
      .filter((s): s is HTMLElement => s !== null);
    const podnozje = document.querySelector("footer");
    let podnozjeVidljivo = false;
    let aktivna: HTMLAnchorElement | null = null;
    let animacija: ReturnType<typeof animate> | undefined;

    // Sekcije koje sada presecaju liniju, po poslednjem javljanju posmatrača. Stanje se vodi iz
    // unosa, a ne merenjem u povratnom pozivu: posmatrač javlja svaku promenu (i pri skoku preko
    // više sekcija), a merenje tokom glatkog skrolovanja može da zakasni za njim.
    const naLiniji = new Set<Element>();

    const trenutnaSekcija = (): HTMLElement | null => {
      if (podnozjeVidljivo) return sekcije.at(-1) ?? null;
      // Na samoj granici dve susedne sekcije obe dodiruju liniju: važi kasnija.
      return sekcije.findLast((s) => naLiniji.has(s)) ?? null;
    };

    const stavka = (sekcija: HTMLElement | null) =>
      sekcija && meni.querySelector<HTMLAnchorElement>(`a[href="#${CSS.escape(sekcija.id)}"]`);

    // Crta je široka 1px (w-px), pa je scaleX jednak širini stavke u px.
    const polozaj = (a: HTMLAnchorElement) => {
      const o = meni.getBoundingClientRect();
      const r = a.getBoundingClientRect();
      return `translate(${r.left - o.left}px, ${r.bottom - o.top + razmakCrte}px) scaleX(${r.width})`;
    };

    const pomeri = (cilj: { transform?: string; opacity: number }) => {
      animacija?.stop();
      if (smanjenoKretanje()) {
        if (cilj.transform) crta.style.transform = cilj.transform;
        crta.style.opacity = String(cilj.opacity);
        return;
      }
      animacija = animate(crta, cilj, { duration: trajanjeSrednje, ease: [...krivaIzlaz] });
    };

    // Crta odmah ispod stavke, bez klizanja (prekinuta animacija ostaje gde je stala).
    const postaviNaMesto = (a: HTMLAnchorElement) => {
      animacija?.stop();
      crta.style.transform = polozaj(a);
    };

    const oznaci = () => {
      const nova = stavka(trenutnaSekcija()) ?? null;
      if (nova === aktivna) return;
      const prethodna = aktivna;
      aktivna = nova;
      prethodna?.removeAttribute("aria-current");
      if (!nova) {
        pomeri({ opacity: 0 });
        return;
      }
      nova.setAttribute("aria-current", "location");
      if (prethodna) {
        // Klizi od prethodne stavke do nove.
        pomeri({ transform: polozaj(nova), opacity: 1 });
      } else {
        // Posle prvog ekrana ili sekcije bez stavke: crta se pojavi na mestu, bez klizanja s druge strane.
        postaviNaMesto(nova);
        pomeri({ opacity: 1 });
      }
    };

    // Promena širine (prelom md, učitan font) pomera stavke: crta odmah prati, bez klizanja.
    // Providnost se postavlja na cilj, da prekinuto pojavljivanje ne ostane na pola.
    const poravnaj = () => {
      if (!aktivna) return;
      postaviNaMesto(aktivna);
      crta.style.opacity = "1";
    };

    const posmatracSekcija = new IntersectionObserver(
      (unosi) => {
        for (const u of unosi) {
          if (u.isIntersecting) naLiniji.add(u.target);
          else naLiniji.delete(u.target);
        }
        oznaci();
      },
      { rootMargin: linijaPosmatranja },
    );
    sekcije.forEach((s) => posmatracSekcija.observe(s));
    const posmatracPodnozja = new IntersectionObserver((unosi) => {
      podnozjeVidljivo = unosi.at(-1)?.isIntersecting ?? false;
      oznaci();
    });
    if (podnozje) posmatracPodnozja.observe(podnozje);
    const posmatracVelicine = new ResizeObserver(poravnaj);
    posmatracVelicine.observe(meni);

    return () => {
      posmatracSekcija.disconnect();
      posmatracPodnozja.disconnect();
      posmatracVelicine.disconnect();
      animacija?.stop();
      aktivna?.removeAttribute("aria-current");
    };
  }, [idjevi]);

  return (
    <div ref={omotac} className="relative">
      {children}
      {/* Ukras: stanje za čitače ekrana nosi aria-current na stavki. Ispod md meni je spisak u panelu, bez crte. */}
      <span
        ref={crtaRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 hidden h-0.5 w-px origin-left bg-accent opacity-0 md:block"
      />
    </div>
  );
}
