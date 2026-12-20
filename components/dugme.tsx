// Dugme-pilula sa strelicom ↗: zajednički stil za linkove i dugmad koji izgledaju kao dugme.
// Upotreba: <a className={`${osnovaDugmeta} ${dugmeGlavno}`}>Tekst <StrelicaDugmeta /></a>.
//
// - min-h-12 (48 px) za dodir; okvir postoji i na glavnoj varijanti, da obe budu iste visine.
// - hover: varijanta je u Tailwind-u v4 već ograničena na @media (hover: hover), pa se na
//   dodir ne pokreće. Podizanje, strelica i svetlo su još i iza motion-safe: uz smanjeno
//   kretanje ostaje samo promena senke (glavno) ili okvira i podloge (sporedno).
// - isolate + before:-z-10: svetlo (::before) ide iznad pozadine dugmeta, a ispod teksta;
//   overflow-hidden ga seče na oblik pilule (okvir fokusa je outline, pa se ne seče).
export const osnovaDugmeta =
  "group relative isolate inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-pilula border px-6 py-3 text-center font-bold transition duration-(--trajanje-kratko) ease-izlaz motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2";

// Glavna varijanta: narandžasta pilula. Na hover-u senka postaje šira i mekša: narandžasti
// odsjaj (shadow-sjaj-akcenta), jer se senka boje olive-deep na tamnoj podlozi ne vidi.
// Preko nje jednom pređe svetlo (animate-svetlo-dugmeta iz globals.css), svaki put kad
// pokazivač uđe na dugme; početni položaj trake (-150 %) je i početak te animacije.
// Boja okvira fokusa zavisi od podloge, pa je u varijanti ispod, a ne ovde.
const glavnoBezFokusa =
  "border-transparent bg-accent text-olive-deep shadow-meka-sm hover:shadow-sjaj-akcenta before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:-z-10 before:w-1/2 before:-translate-x-[150%] before:-skew-x-20 before:bg-linear-to-r before:from-transparent before:via-cream/60 before:to-transparent motion-safe:hover:before:animate-svetlo-dugmeta";

// Glavno dugme na tamnoj podlozi: okvir fokusa outline-accent (5,3:1 na olive-deep).
export const dugmeGlavno = `${glavnoBezFokusa} focus-visible:outline-accent`;

// Glavno dugme na krem podlozi (kontakt forma): narandžasti okvir fokusa ima na kremu samo
// 2,7:1, pa je okvir tamni (olive), kao kod polja forme.
export const dugmeGlavnoKrem = `${glavnoBezFokusa} focus-visible:outline-olive`;

// Sporedna varijanta na tamnoj podlozi: tanak svetli okvir (cream/40 ima oko 3,5:1 na olive-deep).
export const dugmeSporednoTamno =
  "border-cream/40 text-cream hover:border-cream hover:bg-cream/5 focus-visible:outline-cream";

// Sporedna varijanta na krem podlozi (kontakt forma, „Kopiraj”): olive okvir (oko 10:1 na kremu).
export const dugmeSporednoKrem =
  "border-olive text-olive hover:bg-olive hover:text-cream focus-visible:outline-olive";

// Strelica ↗ (sopstveni SVG), dekorativna: tekst dugmeta već kaže kuda vodi.
// Na hover-u dugmeta (group) pomeri se dijagonalno gore-desno. klasePomaka menja okidač
// pomaka (npr. group-hover/kartica u ZanimaMe); pomak mora ostati iza motion-safe.
export function StrelicaDugmeta({
  klasePomaka = "motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5",
}: {
  klasePomaka?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`size-4 shrink-0 transition-transform duration-(--trajanje-kratko) ease-izlaz ${klasePomaka}`}
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}
