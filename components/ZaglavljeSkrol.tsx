"use client";

import { useLayoutEffect, useState, type ReactNode } from "react";

// Klijentski omotač zaglavlja: <header> sa data-providno dok je stranica na samom vrhu.
// Decu (logo i meni) renderuje server; ovde je samo praćenje skrola.
//
// Izgled oba stanja je u klasama koje prosleđuje Zaglavlje. Bez data-providno zaglavlje
// ima čitljivu pozadinu, pa je to stanje bez JS-a i pre hidratacije: ako se stranica
// učita na sredini (osvežavanje, link sa sidrom), meni je odmah čitljiv i preko krem
// sekcije. Na vrhu, posle hidratacije, pozadina se glatko izgubi (tamni prvi ekran je ispod).
export function ZaglavljeSkrol({ className, children }: { className: string; children: ReactNode }) {
  const [providno, setProvidno] = useState(false);

  // Layout efekat: stanje se postavi pre prvog iscrtavanja posle hidratacije.
  useLayoutEffect(() => {
    // React preskače ponovno iscrtavanje kad se vrednost ne promeni, pa je ovo jeftino.
    const proveri = () => setProvidno(window.scrollY <= 0);
    proveri();
    window.addEventListener("scroll", proveri, { passive: true });
    return () => window.removeEventListener("scroll", proveri);
  }, []);

  return (
    <header data-providno={providno || undefined} className={className}>
      {children}
    </header>
  );
}
