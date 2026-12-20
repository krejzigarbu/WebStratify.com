# 01: Dizajn tokeni i tipografija

Specifikacija: `docs/spec/vizuelno-osvezenje-i-animacije.md`. Odluke: `docs/odluke.md`, odeljak „Vizuelno osveženje i animacije”.

**What to build:** Globalni stilovi dobijaju nove tokene: meke senke (dve do tri jačine), zaobljenje pilule, površinu i tanak svetli okvir kartice na tamnoj pozadini, tačkastu mrežu, ugao dijagonalnog reza i zajednička trajanja i krive animacija. Naslovi postaju krupniji i zbijeniji: fluidni `h1` do oko 7,5 rem i `h2` do oko 4 rem. Tekst u DM Sans dobija veći prored. Klijent odmah vidi krupnije i elegantnije naslove na celoj stranici.

**Blocked by:** None (can start immediately)

**Status:** done (čeka commit)

- [x] Tokeni su na jednom mestu, u globalnim stilovima, i koriste se kao Tailwind klase
- [x] Boje brenda se ne menjaju
- [x] `h1` i `h2` su fluidni; na 375 px se reči ne lome niti izlaze van ekrana
- [x] Postojeće gašenje animacija uz smanjeno kretanje ostaje
- [x] Lint i build prolaze; snimci na 375 i 1440 px (SR)
