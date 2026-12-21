import type { KljucOblasti } from "@/content/tip";
import { StrelicaDugmeta } from "./dugme";
import { LinkIzboraOblasti } from "./LinkIzboraOblasti";

// Link „Zanima me ova usluga” na kartici Oblasti saradnje. Vodi na kontakt formu
// sa tom oblašću već izabranom; ponašanje (i bez JS-a) je u LinkIzboraOblasti.
export function ZanimaMe({
  oblast,
  idKontakta,
  idNaslova,
  tekst,
}: {
  oblast: KljucOblasti;
  /** Lokalizovan id kontakt sekcije (sidro). */
  idKontakta: string;
  /** id naslova kartice; dopunjuje naziv linka za čitače ekrana, jer su tri linka istog teksta. */
  idNaslova: string;
  tekst: string;
}) {
  // Okrugla strelica ↗ uz tekst: na hover-u kartice (group/kartica, Usluge.tsx; obuhvata i
  // hover linka) krug postane narandžast (olive-deep strelica na accent ima 5,3:1), a strelica
  // se pomeri dijagonalno. Pomak je iza motion-safe; uz smanjeno kretanje ostaje samo boja.
  // Tanak okvir kruga je ukras: link prepoznaje podvučen tekst.
  return (
    <LinkIzboraOblasti
      oblast={oblast}
      idKontakta={idKontakta}
      aria-describedby={idNaslova}
      className="inline-flex min-h-12 items-center gap-3 font-bold underline decoration-accent underline-offset-4 transition-colors hover:text-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
    >
      {tekst}
      <span
        aria-hidden="true"
        className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-olive/30 text-olive-deep transition-colors duration-(--trajanje-kratko) ease-izlaz group-hover/kartica:border-accent group-hover/kartica:bg-accent"
      >
        <StrelicaDugmeta klasePomaka="motion-safe:group-hover/kartica:translate-x-0.5 motion-safe:group-hover/kartica:-translate-y-0.5" />
      </span>
    </LinkIzboraOblasti>
  );
}
