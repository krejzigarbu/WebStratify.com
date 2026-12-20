# 11: Nove kartice usluga

Specifikacija: `docs/spec/vizuelno-osvezenje-i-animacije.md`. Odluke: `docs/odluke.md`, odeljak „Vizuelno osveženje i animacije”.

**What to build:** Kartice tri Oblasti saradnje zadržavaju sav sadržaj (problem, isporuke, primer, „Zanima me ova usluga”) i dobijaju krupan redni broj, tanke linije, okruglu strelicu ↗ uz link i meku senku. Kartice ulaze jedna za drugom. Blok vrsta saradnje (Jednokratna izrada, Mesečno održavanje) dobija novi stil. Na hover-u se strelica pomeri dijagonalno.

**Blocked by:** 02, 03, 04

**Status:** done (čeka commit)

- [x] „Zanima me ova usluga” i dalje bira oblast u formi i vodi na Kontakt
- [x] Redni broj na kremu ima dovoljan kontrast
- [x] Kartice su poravnate u redu na širokom ekranu
- [x] Bez JS-a i uz smanjeno kretanje kartice su odmah vidljive
- [x] Snimci na 375, 768 i 1440 px

## Beleške (2026-12-20)

- Kartica (`components/Usluge.tsx`): krem površina, `rounded-2xl`, tanak okvir `olive/10` (ukras), `shadow-meka`; krupan broj `RedniBroj velicina="krupno"` (48 px, boja teksta olive-deep, 15:1 na kremu, uz narandžastu tačku kao na naslovu prvog ekrana); tanke linije `olive/15` dele problem, isporuke, primer i link. Ceo sadržaj je ostao.
- „Zanima me ova usluga” (`components/ZanimaMe.tsx`) ima okruglu strelicu ↗ (`StrelicaDugmeta` iz `components/dugme.tsx`, sa novim propom `klasePomaka`). Na hover-u kartice (`group/kartica`, obuhvata i link) krug postane narandžast, a strelica se pomeri 2 px dijagonalno (pomak iza `motion-safe`). Logika klika nije menjana.
- Blok vrsta saradnje: tamna kartica (`olive-deep`, `rounded-2xl`, `shadow-meka`), nazivi sa rombom u narandžastoj (5,3:1), tanke linije `okvir-tamni`.
- Stagger: nova `PojavaGrupe` u `components/PojavaSekcije.tsx` (zajednički hook sa `PojavaSekcije`). Omotač `data-pojava-grupe`, članovi `data-pojava-clan` (tri kartice pa blok saradnje); kreće kad grupa uđe u ekran. Skriveno stanje i rezerva za spor JS su proširene u `app/globals.css`. Upotrebljivo i za tikete 13 i 15.
- Za tiket 12: član pojave (`li`) već nosi `transform` dok traje pojava; nagib staviti na unutrašnji element ili posle `gotovo`, da se ne sudare.
- Provera u headless Chrome-u: pre skrola grupa čeka (providnost 0); kartice ulaze redom (~120 ms razmak), `will-change` se uklanja; na 1440 px kartice iste visine, primeri i linkovi u istoj ravni; klik „Zanima me” → `/?oblast=ai-automatizacija#kontakt`, izabrana oblast i fokus na izboru; uz smanjeno kretanje i bez JS-a sve odmah vidljivo. `npm test` (30/30), lint, tsc i build prolaze.
- Snimci: `screenshots/v2-11-{sr,en}-{375,768,1440}-usluge.png`.
- Code review (standardi + spec), ispravljeno: kontrast u komentaru 5,3:1 (ne 5,7), uklonjeni mrtvi `self-start` i `group/link`, ceo SVG strelice se deli (ne samo putanja), komentar u `Romb.tsx`, senka bloka saradnje `shadow-meka` (po opisu tokena), zapis u `docs/odluke.md`.
- Otvoreno za vlasnika (iz pregleda): (1) na telefonu grupa kreće jednom, pa kartice 02, 03 i blok saradnje ulaze dok su još ispod ekrana; moguće je da svaka kartica ima svoj okidač ispod `lg`. (2) Hover bilo gde na kartici pomera strelicu (kako spec kaže, priča 31), ali je klikabilan samo link; moguće je da cela kartica postane link ili da strelica reaguje samo na link. (3) Fokus tastaturom ne pomera strelicu (spec to ne traži).
