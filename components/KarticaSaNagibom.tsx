"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { hover } from "motion";
import { smanjenoKretanje } from "./animacija";

// Najveći nagib po osi (stepeni), kad je pokazivač na ivici kartice.
const najveciNagib = 4;
// Perspektiva nagiba: veća vrednost daje blaži, ravniji 3D utisak.
const perspektiva = "1000px";
// Nagib samo uz pokazivač koji ima hover (miš, olovka); dodir se još i filtrira po
// pointerType u Motion-ovom hover().
const upitHovera = "(hover: hover)";

const uOpseg01 = (vrednost: number) => Math.min(Math.max(vrednost, 0), 1);

// Dublja senka na hover-u, prema podlozi na kojoj kartica stoji: senka boje olive-deep
// se vidi samo na kremu, pa tamne kartice (Način rada) dobijaju crnu.
const klaseSenke = {
  svetla: "after:shadow-meka-lg",
  tamna: "after:shadow-meka-tamna-lg",
} as const;

// Klijentski omotač kartice (decu renderuje server). Na računaru se kartica blago nagne
// prema pokazivaču: deo ispod pokazivača se udubi (najviše najveciNagib stepeni), a ispod
// nje se pojača meka senka (::after, klaseSenke). Kad pokazivač ode, kartica se
// glatko vrati u ravan.
// - Zona pokazivača je spoljni element, koji se ne naginje: hover i položaj se mere na
//   njemu, pa ivica nagnute kartice ne izmiče ispod miša (nema treperenja na ivici).
//   Zona je flex dete koje raste (flex-1), a kartica se u njoj rasteže po visini.
// - Animiraju se samo transform kartice i opacity senke (CSS prelazi); pomeranje miša
//   i skrol se upisuju najviše jednom po frejmu. Raspored se ne menja.
// - Na dodir, uz smanjeno kretanje (i ako se uključi tokom hover-a) i bez JS-a kartica
//   ostaje ravna i bez dublje senke.
// - Fokus tastaturom ne pokreće nagib (samo pointer događaji). U mirovanju transform nije
//   postavljen, pa je tekst oštar; klikovi rade i dok je kartica nagnuta.
// - Ne stavljati na element koji već nosi transform (npr. data-pojava-clan): nagib bi
//   ga pregazio. Zato je kartica unutar člana pojave.
// - senka="tamna" za karticu na tamnoj podlozi (podrazumevano "svetla", za krem).
// Stanje je u data-nagib kartice ("aktivan" dok je pokazivač u zoni).
export function KarticaSaNagibom({
  className,
  senka = "svetla",
  children,
}: {
  className?: string;
  senka?: keyof typeof klaseSenke;
  children: ReactNode;
}) {
  const zona = useRef<HTMLDivElement>(null);
  const kartica = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const okvirZone = zona.current;
    const element = kartica.current;
    if (!okvirZone || !element) return;

    let zavrsi: (() => void) | undefined;
    const prekini = hover(okvirZone, (_, ulaz) => {
      if (!window.matchMedia(upitHovera).matches || smanjenoKretanje()) return;

      let poslednjiPolozaj = { x: ulaz.clientX, y: ulaz.clientY };
      let frejm = 0;
      const vratiURavan = () => {
        delete element.dataset.nagib;
        element.style.transform = "";
      };
      const nagni = () => {
        frejm = 0;
        if (smanjenoKretanje()) return vratiURavan();
        const okvir = okvirZone.getBoundingClientRect();
        if (!okvir.width || !okvir.height) return;
        // Položaj pokazivača u zoni, 0–1 po svakoj osi.
        const x = uOpseg01((poslednjiPolozaj.x - okvir.left) / okvir.width);
        const y = uOpseg01((poslednjiPolozaj.y - okvir.top) / okvir.height);
        // Pozitivan rotateX odmiče gornju ivicu, pozitivan rotateY desnu.
        const nagibOkoX = ((0.5 - y) * 2 * najveciNagib).toFixed(2);
        const nagibOkoY = ((x - 0.5) * 2 * najveciNagib).toFixed(2);
        if (!element.dataset.nagib) element.dataset.nagib = "aktivan";
        element.style.transform = `perspective(${perspektiva}) rotateX(${nagibOkoX}deg) rotateY(${nagibOkoY}deg)`;
      };
      const zakazi = () => {
        if (!frejm) frejm = requestAnimationFrame(nagni);
      };
      const naPomeraj = (dogadjaj: PointerEvent) => {
        poslednjiPolozaj = { x: dogadjaj.clientX, y: dogadjaj.clientY };
        zakazi();
      };

      zakazi();
      okvirZone.addEventListener("pointermove", naPomeraj);
      // Skrol točkićem pomera karticu ispod mirnog miša: nagib se računa ponovo.
      window.addEventListener("scroll", zakazi, { passive: true });

      // Izlazak pokazivača (ili unmount): nazad u ravan, prelaz u className vraća transform.
      zavrsi = () => {
        okvirZone.removeEventListener("pointermove", naPomeraj);
        window.removeEventListener("scroll", zakazi);
        cancelAnimationFrame(frejm);
        vratiURavan();
        zavrsi = undefined;
      };
      return zavrsi;
    });

    // hover() pri prekidu ne poziva kraj hover-a, pa se kartica vraća u ravan ovde.
    return () => {
      prekini();
      zavrsi?.();
    };
  }, []);

  // Prelaz: kratak dok prati pokazivač, srednji pri povratku u ravan.
  return (
    <div ref={zona} className="flex flex-1">
      <div
        ref={kartica}
        className={`relative transition-transform duration-(--trajanje-srednje) ease-izlaz data-[nagib=aktivan]:duration-(--trajanje-kratko) after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:opacity-0 ${klaseSenke[senka]} after:transition-opacity after:duration-(--trajanje-srednje) after:ease-izlaz data-[nagib=aktivan]:after:opacity-100 ${className ?? ""}`}
      >
        {children}
      </div>
    </div>
  );
}
