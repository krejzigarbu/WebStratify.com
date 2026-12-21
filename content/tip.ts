// Oblik sadržaja stranice. Svaki jezik (sr, en) mora da ga zadovolji,
// pa provera tipova javlja ako jednom jeziku nešto nedostaje.

import type { OznakeMejla } from "@/lib/upit/mailto";
import type { GreskePoPolju, IzborOblasti, PoljeUpita } from "@/lib/upit/posaljiUpit";

/** Stabilni interni ključevi sekcija, isti za sve jezike. */
export const kljuceviSekcija = [
  "services",
  "process",
  "about",
  "faq",
  "contact",
] as const;

export type KljucSekcije = (typeof kljuceviSekcija)[number];

/** Sekcije koje imaju stavku u meniju, ovim redom (sve sekcije). */
export const kljuceviMenija = [
  "services",
  "process",
  "about",
  "faq",
  "contact",
] as const satisfies readonly KljucSekcije[];

export type KljucMenija = (typeof kljuceviMenija)[number];

/**
 * Stabilni slugovi Oblasti saradnje, isti za sve jezike, ovim redom (određuje numeraciju).
 * Ne menjati: na njih će se oslanjati buduće stranice usluga (npr. /usluge/sajtovi-i-seo)
 * i izbor oblasti u kontakt formi.
 */
export const kljuceviOblasti = [
  "digitalni-marketing",
  "sajtovi-i-seo",
  "ai-automatizacija",
] as const;

export type KljucOblasti = (typeof kljuceviOblasti)[number];

/** Jedna Oblast saradnje u sekciji Usluge. */
export type Oblast = {
  naslov: string;
  /** Problem koji oblast rešava, iz ugla Klijenta. */
  problem: string;
  /** Konkretne isporuke, kao kratke stavke. */
  isporuke: string[];
};

/** Jedan korak saradnje u sekciji Način rada. */
export type Korak = { naslov: string; opis: string };

/** Jedno tržište na koje je agencija usmerena (region, međunarodni klijenti). Opis je fokus, ne tvrdnja o postojećim klijentima. */
export type Trziste = { naziv: string; opis: string };

/** Jedno pitanje u sekciji Česta pitanja, sa kratkim odgovorom. */
export type Pitanje = { pitanje: string; odgovor: string };

/** Jedna vrsta saradnje (Jednokratna izrada ili Mesečno održavanje). */
export type VrstaSaradnje = { naziv: string; opis: string };

/** Za svako polje forme, poruka za svaku grešku koju modul „pošalji Upit” može da vrati. */
export type PorukeGresaka = {
  [P in PoljeUpita]-?: Record<NonNullable<GreskePoPolju[P]>, string>;
};

/** Jezik stranice; vrednost za `<html lang>`. */
export type Jezik = "sr" | "en";

/** Naziv izbora iz liste oblasti (Oblast saradnje ili „preporuka”) na jeziku datog sadržaja. */
export function nazivOblasti(sadrzaj: Pick<Sadrzaj, "kontakt" | "usluge">, oblast: IzborOblasti): string {
  return oblast === "preporuka" ? sadrzaj.kontakt.preporuka : sadrzaj.usluge.oblasti[oblast].naslov;
}

export type Sekcija = {
  /** Lokalizovan id elementa sekcije (sidro u URL-u), npr. "usluge". */
  id: string;
  /** Kratki naziv sekcije, prikazan kao mala oznaka sa rombom iznad naslova, npr. "Usluge". */
  oznaka: string;
  /** Naslov-fraza sekcije (h2), npr. "Kako vam pomažemo?". */
  naslov: string;
};

export type Sadrzaj = {
  jezik: Jezik;
  /** Kako se ovaj jezik predstavlja na SR/EN prekidaču druge verzije. */
  nazivJezika: {
    /** Vidljiva oznaka, npr. "SR". */
    oznaka: string;
    /** Pun naziv na samom tom jeziku, za čitače ekrana. */
    naziv: string;
  };
  /** Naslov i opis za pretraživače (<title> i meta description) ove jezičke verzije. */
  metapodaci: {
    /** Naslov u rezultatima pretrage, do oko 60 znakova. */
    naslov: string;
    /** Opis u rezultatima pretrage, do oko 155 znakova. */
    opis: string;
    /** Opis slike za pregled linka (og:image:alt), za čitače ekrana. */
    opisSlike: string;
  };
  prviEkran: {
    naslov: string;
    uvod: string;
    /** Glavno dugme, vodi na kontakt. */
    dugmeUpit: string;
    /** Sporedno dugme, vodi na usluge. */
    dugmeUsluge: string;
  };
  sekcije: Record<KljucSekcije, Sekcija>;
  /** Sekcija Usluge: tri Oblasti saradnje. Bez cena i obećanja rezultata. */
  usluge: {
    uvod: string;
    /** Oznake delova jedne oblasti (vidljive, i za čitače ekrana). */
    oznake: { problem: string; isporuke: string };
    oblasti: Record<KljucOblasti, Oblast>;
    /** Link na kartici oblasti, vodi na kontakt formu sa tom oblašću izabranom. */
    zanimaMe: string;
    /** Vrste saradnje: Jednokratna izrada i Mesečno održavanje. */
    saradnja: {
      naslov: string;
      jednokratna: VrstaSaradnje;
      mesecna: VrstaSaradnje;
    };
  };
  /** Sekcija Način rada: tačno četiri koraka, ovim redom. Bez rokova u brojevima. */
  nacinRada: {
    uvod: string;
    koraci: [Korak, Korak, Korak, Korak];
  };
  /**
   * Sekcija O nama: kratko predstavljanje i dva tržišta, ovim redom (region,
   * međunarodni klijenti). Bez izmišljenih podataka: nema zaposlenih, referenci,
   * recenzija, statistike, sertifikata, adrese ni telefona.
   */
  oNama: {
    /** Pasusi predstavljanja; prvi je istaknut, pa mora da postoji. */
    predstavljanje: [string, ...string[]];
    /** Naslov liste tržišta. */
    naslovTrzista: string;
    trzista: [Trziste, Trziste];
  };
  /**
   * Sekcija Česta pitanja: tačno četiri pitanja, ovim redom — cena i rok, postojeći
   * sajt, Mesečno održavanje, automatizacija i postojeći alati. Cena i rok samo
   * opisno, bez brojeva (dok vlasnik ne dostavi stvarne rokove).
   */
  cestaPitanja: {
    pitanja: [Pitanje, Pitanje, Pitanje, Pitanje];
  };
  /** Sekcija Kontakt: forma za Upit i javna email adresa. */
  kontakt: {
    uvod: string;
    /** Vidljive oznake polja. */
    polja: Record<PoljeUpita, string>;
    /** Prazan izbor na vrhu liste oblasti. */
    izaberiOblast: string;
    /** Izbor „Potrebna mi je preporuka”, posle tri Oblasti saradnje. */
    preporuka: string;
    dugme: string;
    /** Tekst ispred javne email adrese (adresa dolazi iz content/firma). */
    emailUvod: string;
    /** Poruke o greškama, uz polje na koje se odnose. */
    greske: PorukeGresaka;
    /** Ishod poslato: Resend je prihvatio Upit. */
    poslato: string;
    /** Ishod greska: slanje nije uspelo; poziv da se pokuša ponovo ili pošalje iz mejl aplikacije. */
    greskaSlanja: string;
    /** Mailto režim (ishodi nije_podeseno i greska): Upit nije poslat, Klijent ga šalje iz svoje mejl aplikacije. */
    mailto: {
      /** Da direktno slanje nije dostupno, da Upit nije poslat i kako se šalje iz mejl aplikacije. */
      objasnjenje: string;
      /** Dugme koje otvara mailto. */
      otvori: string;
      /** Dugme koje kopira tekst poruke. */
      kopiraj: string;
      /** Potvrda kopiranja; tekst ispred email adrese agencije. */
      kopirano: string;
      /** Kad pregledač odbije kopiranje; tekst ispred email adrese agencije. */
      kopiranjeNeuspelo: string;
      /** Naslov mejla i oznake u njegovom telu. */
      mejl: OznakeMejla;
    };
  };
  zaglavlje: {
    /** Naziv navigacije za čitače ekrana (aria-label). */
    oznakaMenija: string;
    /** Naziv dugmeta mobilnog menija; stanje nosi aria-expanded. */
    dugmeMenija: string;
    /** Kratki tekst stavke menija (isti kao oznaka sekcije). */
    meni: Record<KljucMenija, string>;
  };
  /**
   * Podnožje (components/Podnozje.tsx). Nazivi kolona Usluge i Kontakt su oznake tih sekcija;
   * ime, domen i email dolaze iz content/firma.
   */
  podnozje: {
    /** Naslov kolone sa linkovima na sekcije i naziv te navigacije za čitače ekrana. */
    naslovNavigacije: string;
    /** Naziv reda sa SR/EN prekidačem. */
    jezik: string;
    /** Tekst posle „© godina ime”. */
    prava: string;
  };
  /** Naziv dugmeta za povratak na vrh stranice (components/NaVrh.tsx; aria-label i title). */
  naVrh: string;
  /** Tekst globalne 404 stranice (app/global-not-found.tsx). */
  nePostoji: {
    poruka: string;
    nazad: string;
  };
};
