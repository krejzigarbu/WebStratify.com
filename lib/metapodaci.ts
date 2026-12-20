import type { Metadata } from "next";
import { firma } from "@/content/firma";
import { hreflangPutanje, putanje, sadrzaji } from "@/content/jezici";
import type { Jezik } from "@/content/tip";

/** Open Graph lokal svake verzije (og:locale); engleski tekstovi su na britanskom pravopisu. */
const ogLokali: Record<Jezik, string> = { sr: "sr_RS", en: "en_GB" };

/**
 * Metapodaci oba root layouta (ADR 0002): samo metadataBase, pa se relativne putanje
 * dopunjuju domenom iz `firma.domen`. Mora biti na nivou layouta, jer Next tu rešava
 * sliku iz opengraph-image.tsx; bez toga build upozorava i privremeno koristi localhost.
 * Stranice ga nasleđuju.
 */
export const metapodaciLayouta: Metadata = { metadataBase: new URL(firma.domen) };

/**
 * Metapodaci jedne jezičke verzije: title, meta opis, canonical na sopstvenu verziju,
 * hreflang za sr, en i x-default (srpski je primarna verzija) i Open Graph.
 * Open Graph namerno nema `images`: sliku daje opengraph-image.tsx u segmentu,
 * a `images` ovde bi je pregazio.
 * Relativne putanje se dopunjuju domenom (metadataBase iz `metapodaciLayouta`).
 * Izvozi se iz page.tsx, ne iz layouta, da buduće podstranice (npr. /usluge/…)
 * ne bi nasledile canonical početne stranice.
 */
export function metapodaciVerzije(jezik: Jezik): Metadata {
  const { naslov, opis } = sadrzaji[jezik].metapodaci;
  return {
    title: naslov,
    description: opis,
    alternates: {
      canonical: putanje[jezik],
      languages: hreflangPutanje,
    },
    openGraph: {
      type: "website",
      siteName: firma.ime,
      url: putanje[jezik],
      title: naslov,
      description: opis,
      locale: ogLokali[jezik],
      alternateLocale: Object.entries(ogLokali)
        .filter(([drugi]) => drugi !== jezik)
        .map(([, lokal]) => lokal),
    },
  };
}
