"use client";

import type { MouseEvent } from "react";
import type { KljucOblasti } from "@/content/tip";
import { adresaIzbora, dogadjajIzboraOblasti } from "@/lib/upit/preizborOblasti";
import { StrelicaDugmeta } from "./dugme";

// Link „Zanima me ova usluga” na kartici Oblasti saradnje. Vodi na kontakt formu
// sa tom oblašću već izabranom (forma čita parametar ?oblast=).
// Bez JS-a je običan link: stranica se ponovo učita i skoči na kontakt sekciju, ali
// oblast ostaje neizabrana (izbor postavlja klijentski kod forme).
// Posle hidratacije menja URL preko replaceState (bez učitavanja, upisano u formi ostaje;
// bez novog unosa u istoriji, pa „Nazad” ne prolazi kroz ranije izbore), javlja formi
// događajem i skroluje do sekcije; fokus ide na izbor oblasti.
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
  const href = adresaIzbora(oblast, idKontakta);

  function naKlik(e: MouseEvent<HTMLAnchorElement>) {
    // Novi tab, novi prozor i slično ostaju pregledaču; tamo forma čita parametar pri učitavanju.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    window.history.replaceState(null, "", href);
    window.dispatchEvent(new Event(dogadjajIzboraOblasti));
    document.getElementById(idKontakta)?.scrollIntoView();
  }

  // Okrugla strelica ↗ uz tekst: na hover-u kartice (group/kartica, Usluge.tsx; obuhvata i
  // hover linka) krug postane narandžast (olive-deep strelica na accent ima 5,3:1), a strelica
  // se pomeri dijagonalno. Pomak je iza motion-safe; uz smanjeno kretanje ostaje samo boja.
  // Tanak okvir kruga je ukras: link prepoznaje podvučen tekst.
  return (
    <a
      href={href}
      onClick={naKlik}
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
    </a>
  );
}
