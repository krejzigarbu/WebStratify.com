# 04: Motion i reveal sekcija

Specifikacija: `docs/spec/vizuelno-osvezenje-i-animacije.md`. Odluke: `docs/odluke.md`, odeljak „Vizuelno osveženje i animacije”.

**What to build:** Dodaje se zavisnost `motion`. Kad JS radi, na `<html>` se postavlja oznaka, i tek tada važi skriveno početno stanje animacija. Mali klijentski omotač za reveal i stagger prima decu koju renderuje server. Oznaka, naslov i uvod svake sekcije se blago pojavljuju jedno za drugim kad sekcija uđe u ekran, a romb se blago okrene. Uz smanjeno kretanje sve je odmah u konačnom stanju.

**Blocked by:** 02

**Status:** done (čeka commit)

- [x] Bez JS-a sav sadržaj je vidljiv
- [x] Animira se samo `transform` i `opacity`; nema pomeranja rasporeda (CLS 0, `offsetTop` naslova isti pre i posle pojave)
- [x] Uz emulirano smanjeno kretanje nema animacija
- [x] Sekcije ostaju serverske komponente; tekst i dalje dolazi iz sadržaja
- [x] Izmeren je dodatni klijentski JS i upisan u tiket (cilj je ispod oko 35 kB gzip)
- [x] `npm test`, lint i build prolaze

## Beleške (2026-12-20)

- `motion` 15.0.3. Koristi se `inView` i `stagger` iz `motion` i `animate` iz `motion/mini` (WAAPI), da paket ostane mali.
- **Dodatni klijentski JS:** skripte koje učitava `/` (i `/en`) pre: 182,3 kB gzip, posle: 186,8 kB gzip, dakle **+4,5 kB gzip** (posle ispravki iz pregleda) (merenje: zbir gzip veličina svih `/_next/static/*.js` iz prerenderovanog HTML-a).
- Oznaka `data-js` na `<html>` postavlja se inline skriptom u `<head>` (`components/JsOznaka.tsx`, po Next.js vodiču „Preventing flash before hydration”); `<html>` u oba layouta ima `suppressHydrationWarning`.
- Skriveno stanje (`[data-pojava]`) i okret romba (`.romb-okret`, CSS prelaz) su u `app/globals.css`, samo uz `html[data-js]` i `prefers-reduced-motion: no-preference`.
- `components/PojavaSekcije.tsx` omotava sadržaj sekcije u `Stranica`; uvod je označen sa `data-pojava` u Uslugama, Načinu rada i Kontaktu. O nama i Česta pitanja nemaju uvod (O nama dobija svoju pojavu u tiketu 15).
- Okidač je margina (vrh sekcije pređe donjih 15 % ekrana), ne udeo sekcije u ekranu, jer bi duge sekcije na telefonu krenule prekasno.
- Provera u headless Chrome-u (1440 px): pre skrola sve sekcije čekaju; pri ulasku oznaka, naslov i uvod idu jedno za drugim (~120 ms razmak, gotovo za < 1 s); posle kraja nema treptaja; `will-change` se uklanja. Uz smanjeno kretanje i bez JS-a sve je odmah vidljivo. Učitavanje na `/#kontakt` pojavljuje samo Kontakt. Bez grešaka u konzoli.
- Rezerva za spor JS (iz pregleda koda, priča 60): ako klijentski kod ne postavi `data-pojava-aktivna` na `<html>` za 3 s, CSS animacija ipak prikaže sadržaj. Provereno blokiranjem JS paketa: na 1,5 s skriveno, na 4 s sve vidljivo.
- Ispravke iz pregleda koda: smanjeno kretanje uključeno tokom rada preskače animaciju; Motion animira samo do krajnjih vrednosti (početne čita iz CSS-a, pa pomak nije zapisan dvaput); `JsOznaka` prati obrazac iz vodiča (`type="text/plain"` na klijentu); `data-js` se ponovo postavlja posle Strict Mode remounta u razvoju; izuzetak „tokeni na dva mesta” (`components/animacija.ts`) upisan u `docs/odluke.md`.
