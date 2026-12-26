"use client";

import { useSyncExternalStore, type MouseEvent } from "react";
import type { DrugaVerzija } from "@/content/jezici";
import { okvirFokusa } from "./fokus";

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
// Prikaz: pilula sa dva polja, uvek redom SR pa EN. Trenutni jezik je popunjen kremom i nije
// link; čitač ekrana čuje samo link (jezik stranice nosi <html lang>).
// Polja su visoka 36 px, a površina linka za dodir je 48 px (sloj ::after).
export function PrekidacJezika({
  verzija,
  trenutni,
}: {
  verzija: DrugaVerzija;
  /** Vidljiva oznaka jezika ove stranice, npr. "SR". */
  trenutni: string;
}) {
  const hash = useSyncExternalStore(pratiHash, () => window.location.hash, () => "");

  // hashchange ne javlja promene preko History API-ja (pushState, replaceState), pa se hash
  // i query string čitaju u trenutku klika.
  function naKlik(e: MouseEvent<HTMLAnchorElement>) {
    e.currentTarget.href = adresa(verzija, window.location.hash, window.location.search);
  }

  const polje = "flex h-9 min-w-10 items-center justify-center rounded-pilula px-2.5 text-sm font-bold";

  return (
    <span className="inline-flex shrink-0 rounded-pilula border border-cream/40 p-0.5">
      <span
        aria-hidden="true"
        className={`${polje} bg-cream text-olive-deep ${verzija.jezik === "sr" ? "order-last" : ""}`}
      >
        {trenutni}
      </span>
      <a
        href={adresa(verzija, hash)}
        onClick={naKlik}
        lang={verzija.jezik}
        hrefLang={verzija.jezik}
        aria-label={`${verzija.naziv} (${verzija.oznaka})`}
        className={`${okvirFokusa} ${polje} relative text-cream transition-colors after:absolute after:inset-x-0 after:-inset-y-1.5 hover:text-accent`}
      >
        {verzija.oznaka}
      </a>
    </span>
  );
}
