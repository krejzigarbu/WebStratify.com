"use client";

import { useSyncExternalStore, type MouseEvent } from "react";
import type { DrugaVerzija } from "@/content/jezici";

function pratiHash(obavesti: () => void) {
  window.addEventListener("hashchange", obavesti);
  return () => window.removeEventListener("hashchange", obavesti);
}

/**
 * Adresa druge verzije za dati hash; nepoznat ili prazan hash vodi na njen vrh.
 * Query string (npr. ?oblast= iz linka „Zanima me ova usluga”) prelazi nepromenjen.
 */
function adresa({ putanja, sidra }: DrugaVerzija, hash: string, search = "") {
  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    // Neispravno kodiran hash ostaje kakav jeste i neće se poklopiti ni sa jednom sekcijom.
  }
  // hasOwn, da "#toString" i slični ne pogode nasleđena svojstva objekta.
  return Object.hasOwn(sidra, id) ? `${putanja}${search}#${sidra[id]}` : `${putanja}${search}`;
}

// SR/EN prekidač. Običan link (ne next/link): prelaz ponovo učitava stranicu, jer
// svaki jezik ima svoj root layout (ADR 0002). Bez JS-a (i na serveru) vodi na vrh
// druge verzije; posle hidratacije prati hash i vodi na istu sekciju na drugom jeziku.
// Hash sa loga ("#top") nije sekcija, pa vodi na vrh.
// Prikaz „SR / EN”: trenutni jezik je istaknut i nije link; čitač ekrana čuje samo link
// (trenutni jezik i kosa crta su ukras, jezik stranice nosi <html lang>).
export function PrekidacJezika({
  verzija,
  trenutni,
  className,
}: {
  verzija: DrugaVerzija;
  /** Vidljiva oznaka jezika ove stranice, npr. "SR". */
  trenutni: string;
  className: string;
}) {
  const hash = useSyncExternalStore(pratiHash, () => window.location.hash, () => "");

  // hashchange ne javlja promene preko History API-ja (pushState, replaceState), pa se hash
  // i query string čitaju u trenutku klika.
  function naKlik(e: MouseEvent<HTMLAnchorElement>) {
    e.currentTarget.href = adresa(verzija, window.location.hash, window.location.search);
  }

  return (
    <span className="flex items-center gap-1.5">
      <span aria-hidden="true" className="font-bold text-cream">
        {trenutni}
      </span>
      <span aria-hidden="true" className="text-cream/50">
        /
      </span>
      <a
        href={adresa(verzija, hash)}
        onClick={naKlik}
        lang={verzija.jezik}
        hrefLang={verzija.jezik}
        aria-label={`${verzija.naziv} (${verzija.oznaka})`}
        className={className}
      >
        {verzija.oznaka}
      </a>
    </span>
  );
}
