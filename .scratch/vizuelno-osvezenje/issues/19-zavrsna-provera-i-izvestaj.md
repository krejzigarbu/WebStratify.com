# 19: Završna provera i izveštaj

Specifikacija: `docs/spec/vizuelno-osvezenje-i-animacije.md`. Odluke: `docs/odluke.md`, odeljak „Vizuelno osveženje i animacije”.

**What to build:** Provera celog redizajna po listi od 10 tačaka iz specifikacije, sa izveštajem u `docs/` i snimcima u `screenshots/`.

**Blocked by:** 01–18

**Status:** done (čeka commit; tačka o glatkoći čeka vlasnika)

- [x] Lint i build bez grešaka i upozorenja; `npm test` prolazi
- [x] Snimci na 375, 768 i 1440 px, SR i EN: svaka sekcija, otvoren mobilni meni, stranica 404
- [x] Smanjeno kretanje: bez parallaxa, nagiba i reveal animacija; sadržaj je odmah vidljiv
- [x] Bez JS-a: sav sadržaj je vidljiv; forma i linkovi rade
- [x] Aktivna stavka menija prati sekciju; SR/EN prekidač čuva sekciju
- [ ] CLS ≈ 0 i skrolovanje bez seckanja (delimično: CLS 0 potvrđen; glatkoća izmerena samo u headless Chrome-u, čeka jedan DevTools Performance snimak vlasnika na pravom uređaju)
- [x] Dodatni JS od Motion-a je ispod oko 35 kB gzip
- [x] Kontrast je najmanje 4,5:1 za tekst i 3:1 za okvire i krupan tekst (izuzetak za vlasnika: ispuna narandžastog dugmeta na kremu 2,73:1, vidi izveštaj)
- [x] Tastatura: vidljiv fokus; meni radi sa Escape-om i Tab-om
- [x] Forma: „Zanima me ova usluga” bira oblast; mailto režim i „poslato” sa kvačicom rade

Izveštaj: `docs/izvestaj-provere-redizajna.md`. Snimci: `screenshots/v2-19-*.png`. Ispravljeno usput: upozorenje `next build` o `metadataBase` (`metapodaciLayouta` u `lib/metapodaci.ts`, izvoze ga oba root layouta). Otvoreno za vlasnika: Performance snimak na pravom uređaju, ispuna dugmeta na kremu 2,73:1. Logo-link i dugme „Meni” povećani na 48 px po odluci vlasnika (`components/Zaglavlje.tsx`, `components/MobilniMeni.tsx`).
