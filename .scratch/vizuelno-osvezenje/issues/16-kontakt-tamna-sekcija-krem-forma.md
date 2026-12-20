# 16: Kontakt: tamna sekcija, krem forma

Specifikacija: `docs/spec/vizuelno-osvezenje-i-animacije.md`. Odluke: `docs/odluke.md`, odeljak „Vizuelno osveženje i animacije”.

**What to build:** Kontakt je tamna sekcija; uvod i email su na tamnoj pozadini, a forma stoji na krem kartici sa mekom senkom. „Pošalji” postaje narandžasta pilula. Kada Upit zaista bude poslat, uz potvrdu se iscrtava kvačica. Logika forme, slanje, zaštita od spama i mailto režim se ne menjaju.

**Blocked by:** 02, 03

**Status:** done (čeka commit)

- [x] Polja, greške i poruke zadržavaju proverene boje i kontrast
- [x] Email link je vidljiv i čitljiv na tamnoj pozadini i može da se kopira
- [x] Kvačica se pojavljuje samo u stanju „poslato”, nikad u mailto režimu ni pri grešci
- [x] Blokada ponovljenog klika i dalje radi
- [x] `npm test`, lint i build prolaze

## Beleške (2026-12-20)

- `components/Kontakt.tsx`: krem kartica forme dobija `shadow-meka-tamna-lg` (crna; olive senka se na tamnoj podlozi ne vidi). Tamna podloga sekcije i email link su već bili urađeni (tiket 02).
- `components/dugme.tsx`: boja okvira fokusa izdvojena iz zajedničke glavne varijante: `dugmeGlavno` (tamna podloga, narandžasti okvir) i nova `dugmeGlavnoKrem` (tamni olive okvir, jer narandžasta na kremu ima 2,7:1). Nova `dugmeSporednoKrem` za „Kopiraj tekst poruke”.
- `components/KontaktForma.tsx`: „Pošalji” i „Otvori mejl aplikaciju” su narandžaste pilule sa strelicom ↗, „Kopiraj” je sporedna pilula bez strelice. Stare klase dugmadi forme su uklonjene. Kvačica (`Kvacica`, SVG `aria-hidden`) stoji u `role="status"` poruci samo uz „poslato” (`kvacica` iz `prikazIshoda`), a dok se sledeći Upit šalje nema je.
- `app/globals.css`: token `--animate-iscrtavanje-kvacice` (srednje trajanje, `stroke-dashoffset` od 1 do 0, `pathLength="1"`), iza `motion-safe:`; uz smanjeno kretanje kvačica je odmah cela.
- Provera (headless Chrome, `next start`), SR i EN, 1440, 768 i 375 px:
  - podloga sekcije olive-deep, kartica krem sa senkom; dugme pilula (radius 9999px), narandžasto, sa strelicom; bez vodoravnog preliva;
  - email link krem, podvučen narandžastom, tekst se može označiti (`user-select: auto`);
  - „poslato” (server sa podešavanjima, popunjeno polje-mamac → spam → „poslato”, bez mrežnog poziva): kvačica postoji, animacija `iscrtavanje-kvacice` 0,6 s, krajnji `stroke-dashoffset` 0; uz smanjeno kretanje trajanje 0 s i kvačica cela;
  - mailto režim (server bez podešavanja) i greška slanja: bez kvačice, mailto dugmad su pilule;
  - dva klika u istom trenutku na „Pošalji”: jedan POST;
  - fokus tastaturom na „Pošalji”: okvir olive (rgb 52 63 36), 2 px;
  - `npm test` (30/30), lint, tsc i build prolaze.
- Snimci: `screenshots/v2-16-{sr,en}-{375,768,1440}-kontakt.png`, `v2-16-{sr,en}-1440-poslato.png`, `v2-16-sr-1440-mailto.png`.
- Otvoreno za vlasnika:
  1. „Kopiraj tekst poruke” je pilula bez strelice ↗ (odluka kaže „sva dugmad sa strelicom”, ali kopiranje ne vodi nikuda).
  2. Kvačica je tamna na narandžastom krugu, levo od poruke „Poslato…”. Krug na kremu ima 2,7:1 i tretiran je kao ukras (poruku nosi tekst).
- Code review (standardi + spec), ispravljeno:
  - kvačica se odlučuje u `prikazIshoda` (polje `kvacica`), umesto drugog poređenja `ishod.vrsta` u JSX-u;
  - kvačica nestaje dok se šalje sledeći Upit, pa se posle novog „poslato” ponovo iscrta (ranije je ostajala nacrtana bez nove animacije);
  - animacija kvačice je iza `motion-safe:`, kao ostale animacije;
  - `disabled:pointer-events-none` je uklonjen (nije tražen, a dugme je pri kliku „padalo” jer gubi hover);
  - `glavno` → `glavnoBezFokusa` u `dugme.tsx`; `strokeDasharray` kao atribut SVG-a;
  - komentari u `globals.css` (senka `shadow-meka-tamna-lg` sada i za karticu forme, prelom zaglavlja);
  - u `docs/odluke.md`: „Kopiraj” bez strelice i narandžasti krug kvačice označeni kao „čeka potvrdu vlasnika”.
  Ponovljena provera u Chrome-u: isti rezultati kao gore; uz smanjeno kretanje animacije nema (`none`), kvačica cela; drugo uzastopno slanje: tokom slanja bez kvačice, posle opet nacrtana; preizbor oblasti `?oblast=` radi za sve četiri vrednosti; `npm test` (30/30), lint, tsc i build prolaze.
