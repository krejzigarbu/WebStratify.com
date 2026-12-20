import { en } from "./en";
import { sr } from "./sr";
import { kljuceviSekcija, type Jezik, type Sadrzaj } from "./tip";

// Veza između jezičkih verzija (ADR 0002): svaka verzija ima svoju putanju,
// a sekcije se između jezika prevode preko stabilnog ključa (kljuceviSekcija).

/** Sadržaj svake jezičke verzije. */
export const sadrzaji = { sr, en } satisfies Record<Jezik, Sadrzaj>;

/** Putanja stranice za svaki jezik. */
export const putanje: Record<Jezik, string> = { sr: "/", en: "/en" };

/**
 * Hreflang alternative: putanja svakog jezika plus `x-default`, koji vodi na srpsku
 * (primarnu) verziju. Isti skup koriste metapodaci stranica i sitemap.
 */
export const hreflangPutanje: Record<Jezik | "x-default", string> = { ...putanje, "x-default": putanje.sr };

/** Sve što SR/EN prekidač treba da zna o verziji na koju vodi. */
export type DrugaVerzija = {
  jezik: Jezik;
  /** Putanja druge verzije, npr. "/en". */
  putanja: string;
  /** Lokalizovan id sekcije na ovoj stranici → id iste sekcije na drugoj, npr. { usluge: "services" }. */
  sidra: Record<string, string>;
  /** Vidljiva oznaka, npr. "EN". */
  oznaka: string;
  /** Pun naziv jezika na samom tom jeziku, za čitače ekrana, npr. "English". */
  naziv: string;
};

/** Druga jezička verzija u odnosu na stranicu na jeziku `jezik`. */
export function drugaVerzija(jezik: Jezik): DrugaVerzija {
  const drugi: Jezik = jezik === "sr" ? "en" : "sr";
  const { oznaka, naziv } = sadrzaji[drugi].nazivJezika;
  return {
    jezik: drugi,
    putanja: putanje[drugi],
    sidra: Object.fromEntries(
      kljuceviSekcija.map((kljuc) => [sadrzaji[jezik].sekcije[kljuc].id, sadrzaji[drugi].sekcije[kljuc].id]),
    ),
    oznaka,
    naziv,
  };
}
