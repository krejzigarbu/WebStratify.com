import { scroll } from "motion";
import { animate } from "motion/mini";

// Zajednički „ritam” animacija za klijentske komponente koje koriste Motion.
// Vrednosti su iste kao tokeni u app/globals.css (--ease-izlaz, --ease-ulaz-izlaz,
// --trajanje-kratko, --trajanje-srednje, --trajanje-dugo); Motion (WAAPI) ne prima CSS promenljive,
// pa se menjaju na oba mesta. Ovde je i zajednički pomoćnik za transform vezan za skrol
// (transformSaSkrolom: parallax prvog ekrana, vremenska linija Načina rada).

/** Kriva --ease-izlaz: cubic-bezier(0.16, 1, 0.3, 1). */
export const krivaIzlaz = [0.16, 1, 0.3, 1] as const;

/** Kriva --ease-ulaz-izlaz: cubic-bezier(0.65, 0, 0.35, 1). */
export const krivaUlazIzlaz = [0.65, 0, 0.35, 1] as const;

/** --trajanje-kratko (200 ms), u sekundama: zatvaranje mobilnog menija. */
export const trajanjeKratko = 0.2;

/** --trajanje-srednje (600 ms), u sekundama, kako ga Motion očekuje. */
export const trajanjeSrednje = 0.6;

/** --trajanje-dugo (1200 ms), u sekundama: svetlosni prelaz. */
export const trajanjeDugo = 1.2;

/** Da li je u sistemu sada uključeno smanjeno kretanje (proverava se i tokom rada). */
export const smanjenoKretanje = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Medijski upit „bez smanjenog kretanja”, za sastavljanje upita animacija vezanih za skrol. */
export const upitBezSmanjenogKretanja = "(prefers-reduced-motion: no-preference)";

type OpcijeSkrola = NonNullable<Parameters<typeof scroll>[1]>;

/**
 * Vezuje transform elementa za skrol (Motion scroll(), linearno: napredak skrola je
 * napredak animacije) dok važi medijski upit; prati promenu upita dok je stranica otvorena.
 * Kad upit ne važi, element nema transform (inline stil se briše).
 * Vraća funkciju za gašenje (za cleanup efekta).
 * Redosled gašenja: prvo cancel, pa odvajanje. Pri odvajanju aktivne animacije Motion
 * upisuje trenutni transform (commitStyles), što baca grešku na elementu sa display: none.
 */
export function transformSaSkrolom(
  element: HTMLElement,
  transform: [string, string],
  upit: string,
  opcije: OpcijeSkrola,
): () => void {
  const mediji = window.matchMedia(upit);
  let ugasi: (() => void) | undefined;
  const azuriraj = () => {
    ugasi?.();
    ugasi = undefined;
    if (!mediji.matches) return;
    const animacija = animate(element, { transform }, { ease: "linear" });
    const odvoji = scroll(animacija, opcije);
    ugasi = () => {
      animacija.cancel();
      odvoji();
      element.style.transform = "";
    };
  };

  azuriraj();
  mediji.addEventListener("change", azuriraj);
  return () => {
    mediji.removeEventListener("change", azuriraj);
    ugasi?.();
  };
}
