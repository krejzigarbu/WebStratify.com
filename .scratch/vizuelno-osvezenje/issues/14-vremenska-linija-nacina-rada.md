# 14: Vremenska linija Načina rada

Specifikacija: `docs/spec/vizuelno-osvezenje-i-animacije.md`. Odluke: `docs/odluke.md`, odeljak „Vizuelno osveženje i animacije”.

**What to build:** Narandžasta linija se iscrtava kroz brojeve koraka u skladu sa skrolovanjem kroz sekciju: vodoravno na širokom ekranu, uspravno uz kartice na uskom.

**Blocked by:** 13

**Status:** done (čeka commit)

- [x] Bez JS-a i uz smanjeno kretanje linija je odmah cela
- [x] Linija je dekorativna i skrivena od čitača ekrana
- [x] Bez seckanja i bez pomeranja rasporeda
- [x] Snimci na 375 i 1440 px

## Beleške (2026-12-20)

- Nova klijentska komponenta `components/VremenskaLinija.tsx` omotava listu koraka: staza (`okvir-tamni`, 2 px) i narandžasta ispuna. Ispuna se vezuje za prolaz liste kroz tačku na 65 % visine ekrana (`start 65%` → `end 65%`), preko novog zajedničkog pomoćnika `transformSaSkrolom` u `components/animacija.ts` (Motion `scroll()`, samo `transform`: `scaleX` od lg, `scaleY` ispod md). Vezuje se samo prikazana linija (upit širine i bez smanjenog kretanja). Parallax prvog ekrana (`SlojeviPrvogEkrana.tsx`) sada koristi isti pomoćnik.
- Početno stanje (prazna ispuna) zadaje `globals.css` (`[data-ispuna-linije]`), samo uz `html[data-js]` i bez smanjenog kretanja. Zato je tačno i pre hidracije (npr. osvežavanje usred sekcije). Bez JS-a i uz smanjeno kretanje linija je cela. To važi i kad se smanjeno kretanje uključi tokom rada; kad se isključi, linija se ponovo vezuje za skrol.
- Raspored: od lg linija je vodoravna iznad kartica (`lg:pt-10`), a ispod md uspravna, levo uz kartice (`max-md:pl-8`). U svakom koraku (`NacinRada.tsx`) je narandžasti `Romb` (SVG) na liniji: ispod md u visini sredine broja, a od lg iznad početka broja. Pomaci su u rem (`calc`), pa prate veličinu fonta. Romb je u `li`, a izvan člana pojave (`data-pojava-clan` je sada unutrašnji `div`), pa od početka stoji na liniji. **Na md (2×2) linije i rombova nema.**
- Linija i rombovi su `aria-hidden`.
- Pri gašenju ide prvo `cancel()`, pa odvajanje. Motion inače zove `commitStyles`, koji baca grešku na skrivenom elementu (`display: none`).
- Provera (headless Chrome, `next start`):
  - napredak 0 / 0,25 / 0,5 / 1 prati skrol na 1440 i 375 (SR i EN);
  - rombovi su tačno na liniji, a ispod md u visini sredine broja;
  - CLS 0;
  - skrol točkićem: p95 frejma oko 17 ms (1440 i 375), po jedan dug frejm (verovatno početak pojave kartica);
  - linija je prazna već 100 ms posle učitavanja na `/#nacin-rada`, pre vezivanja za skrol;
  - smanjeno kretanje (od početka i uključeno tokom rada) i bez JS-a: linija je cela;
  - posle širenja 375 → 1440 vodoravna linija prati skrol;
  - na 768 linije nema;
  - pojava kartica i parallax (samo od lg) i dalje rade;
  - `npm test` (30/30), lint, tsc i build prolaze.
- Snimci: `screenshots/v2-14-{sr,en}-{375,1440}-linija.png` i `v2-14-sr-768-linija.png`.
- Code review (standardi + spec), ispravljeno:
  - rombovi su se pomerali sa pojavom kartica;
  - px pomaci rombova su prebačeni u rem;
  - romb je sada SVG `Romb`;
  - animacija se pravi samo za prikazanu liniju;
  - početno stanje pre hidracije je u CSS-u;
  - dupli kod sa parallaxom prebačen je u `transformSaSkrolom` (time je ispravljen i redosled gašenja u parallaxu);
  - zajednički upit `upitBezSmanjenogKretanja`;
  - dodat je EN snimak na 375.
- Otvoreno za vlasnika:
  1. Na md (dve kolone) linije nema. Spec i odluke ne predviđaju izuzetak; moguće je uspravna linija levo i na md.
  2. Od lg linija ide iznad kartica, sa rombom iznad svakog broja, a ne kroz same brojeve. Kartice su neprovidne, pa bi linija kroz brojeve prelazila preko teksta.
  3. Linija ide celom širinom/visinom liste, i posle poslednjeg romba.
  4. Na lg je lista niska, pa se cela vodoravna linija iscrta za kratak skrol (oko 340 px).
  5. Ako se JS paket uopšte ne učita (a `data-js` je postavljen), linija ostaje prazna. Ukras je, pa nema rezerve kao kod pojave.
