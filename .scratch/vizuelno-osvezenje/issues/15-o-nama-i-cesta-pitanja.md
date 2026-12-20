# 15: O nama i Česta pitanja

Specifikacija: `docs/spec/vizuelno-osvezenje-i-animacije.md`. Odluke: `docs/odluke.md`, odeljak „Vizuelno osveženje i animacije”.

**What to build:** Doteran stil sekcija O nama i Česta pitanja u novom izgledu. Istaknuta rečenica, tržišta (sa narandžastom crtom) i pitanja se pojavljuju postepeno, jedno za drugim. Odgovori ostaju uvek vidljivi, bez sklapanja.

**Blocked by:** 04

**Status:** done (čeka commit)

- [x] Struktura naslova ostaje (pitanja su `h3`)
- [x] Bez JS-a i uz smanjeno kretanje sve je odmah vidljivo
- [x] Snimci na 375, 768 i 1440 px za SR i EN

## Beleške (2026-12-20)

- `components/ONama.tsx`: istaknuta rečenica je krupna, u fontu naslova (`font-display`, 2xl → 3xl), i zajedno sa ostatkom predstavljanja nastavlja niz pojave sekcije posle naslova (`data-pojava`, kao uvod u drugim sekcijama). Tržišta („Gde radimo” i tri stavke) su zasebna `PojavaGrupe`, pa na uskom ekranu, gde su ispod teksta, ulaze tek kad sama uđu u ekran. Narandžasta crta je sada 3 px (ukras; narandžasta na kremu ima 2,7:1, sadržaj nosi naziv tržišta).
- `components/CestaPitanja.tsx`: lista pitanja je `PojavaGrupe`, svako pitanje sa odgovorom je član (`data-pojava-clan`). Pitanja su `h3` (2xl od md), crta iznad pitanja ima kratak narandžasti početak (`aria-hidden`). Odgovori su uvek vidljivi.
- Bez novih klijentskih komponenti i bez izmena u `globals.css`: koristi se postojeći `PojavaGrupe`.
- Provera (headless Chrome, `next start`), 1440, 768 i 375 px, SR i EN:
  - pre skrola sve čeka skriveno; pri ulasku O nama: oznaka, naslov, istaknuta rečenica, drugi pasus redom (~120 ms razmak), tržišta tek kad njihova lista uđe u ekran; Česta pitanja: oznaka i naslov, pa pitanja jedno za drugim;
  - `offsetTop` svih elemenata pojave isti pre i posle; CLS 0;
  - uz smanjeno kretanje i bez JS-a sve je odmah vidljivo (bez skrola);
  - struktura naslova: `h2` sekcije, `h3` „Gde radimo” i `h3` za svako pitanje;
  - bez grešaka u konzoli; `npm test` (30/30), lint, tsc i build prolaze.
- Snimci: `screenshots/v2-15-{sr,en}-{375,768,1440}-{o-nama,cesta-pitanja}.png`.
- Code review (standardi + spec), ispravljeno:
  - suvišan `text-balance` na `h3` pitanja je uklonjen (baza ga već daje svim naslovima);
  - narandžasti početak crte iznad pitanja je 3 px, kao crta uz tržišta;
  - razmak posle naslova O nama je vraćen na `mt-6`, kao u drugim sekcijama;
  - zapis za tiket 15 je dodat u `docs/odluke.md`.
  Ponovljena provera u Chrome-u posle ispravki: isti rezultati, CLS 0, snimci osveženi.
- Otvoreno za vlasnika:
  1. Na širokom ekranu tržišta (desna kolona) ulaze tek kad njihov vrh pređe donjih 15 % ekrana, pa pri sporom skrolu kasne malo za tekstom levo; pri skoku na sidro ulaze zajedno sa njim.
  2. Narandžasta crta uz tržišta je deblja (3 px), ali ostaje narandžasta (2,7:1 na kremu), kao ukras.
