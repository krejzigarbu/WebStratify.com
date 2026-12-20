"use client";

import { useLayoutEffect, useState } from "react";

// Okruglo dugme sa strelicom ↑ dole desno: vraća na početak stranice. Pojavi se kad Klijent
// skroluje dalje od prvog ekrana, a sakrije se kad se vrati na njega.
//
// - Narandžasto (accent) sa tamnom strelicom: vidi se i na krem i na tamnim sekcijama,
//   a strelica olive-deep ima oko 6,9:1 na narandžastoj. Senka je crna (shadow-meka-tamna-lg),
//   jer se olive senka na tamnoj podlozi ne vidi.
// - Skrivanje kroz visibility (uz opacity i pomak): skriveno dugme nije u redosledu Tab-a ni
//   za čitače ekrana. Pomak je iza motion-safe; uz smanjeno kretanje samo bledi (prelazi
//   su ionako ugašeni u globals.css).
// - Fokus: prsten olive-deep sa krem razmakom (ring-offset), pa se vidi na obe podloge.
// - Glatki skrol daje CSS (scroll-behavior u globals.css, samo bez smanjenog kretanja).
//   Fokus posle klika ide na prvi link zaglavlja (logo), da tastatura nastavi od vrha.
// - Bez JS-a dugme se ne prikazuje (ne bi radilo).
// - z-40: ispod zaglavlja (z-50) i otvorenog mobilnog menija u njemu.
export function NaVrh({ oznaka }: { oznaka: string }) {
  const [vidljivo, setVidljivo] = useState(false);

  useLayoutEffect(() => {
    // Prag: visina jednog ekrana, otprilike kraj prvog ekrana.
    const proveri = () => setVidljivo(window.scrollY > window.innerHeight);
    proveri();
    window.addEventListener("scroll", proveri, { passive: true });
    window.addEventListener("resize", proveri);
    return () => {
      window.removeEventListener("scroll", proveri);
      window.removeEventListener("resize", proveri);
    };
  }, []);

  const naVrh = () => {
    window.scrollTo({ top: 0 });
    document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={naVrh}
      aria-label={oznaka}
      title={oznaka}
      className={`fixed right-4 bottom-4 z-40 inline-flex size-12 items-center justify-center rounded-full bg-accent text-olive-deep shadow-meka-tamna-lg transition-[opacity,translate,visibility] duration-(--trajanje-kratko) ease-izlaz hover:shadow-sjaj-akcenta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive-deep focus-visible:ring-offset-2 focus-visible:ring-offset-cream md:right-8 md:bottom-8 ${
        vidljivo ? "visible opacity-100" : "invisible opacity-0 motion-safe:translate-y-2"
      }`}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5"
      >
        <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
      </svg>
    </button>
  );
}
