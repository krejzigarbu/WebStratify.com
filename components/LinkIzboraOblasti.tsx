"use client";

import type { ComponentProps, MouseEvent } from "react";
import type { KljucOblasti } from "@/content/tip";
import { adresaIzbora, dogadjajIzboraOblasti } from "@/lib/upit/preizborOblasti";

// Link koji vodi na kontakt formu sa datom oblašću već izabranom (forma čita parametar ?oblast=).
// Deli ga link „Zanima me ova usluga” na karticama usluga (ZanimaMe) i spisak usluga u podnožju.
// Bez JS-a je običan link: stranica se ponovo učita i skoči na kontakt sekciju, ali
// oblast ostaje neizabrana (izbor postavlja klijentski kod forme).
// Posle hidratacije menja URL preko replaceState (bez učitavanja, upisano u formi ostaje;
// bez novog unosa u istoriji, pa „Nazad” ne prolazi kroz ranije izbore), javlja formi
// događajem i skroluje do sekcije; fokus ide na izbor oblasti.
export function LinkIzboraOblasti({
  oblast,
  idKontakta,
  ...ostalo
}: {
  oblast: KljucOblasti;
  /** Lokalizovan id kontakt sekcije (sidro). */
  idKontakta: string;
} & Omit<ComponentProps<"a">, "href" | "onClick">) {
  const href = adresaIzbora(oblast, idKontakta);

  function naKlik(e: MouseEvent<HTMLAnchorElement>) {
    // Novi tab, novi prozor i slično ostaju pregledaču; tamo forma čita parametar pri učitavanju.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    window.history.replaceState(null, "", href);
    window.dispatchEvent(new Event(dogadjajIzboraOblasti));
    document.getElementById(idKontakta)?.scrollIntoView();
  }

  return <a href={href} onClick={naKlik} {...ostalo} />;
}
