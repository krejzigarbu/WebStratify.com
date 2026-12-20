# 07: Dijagonalni prelazi između sekcija

Specifikacija: `docs/spec/vizuelno-osvezenje-i-animacije.md`. Odluke: `docs/odluke.md`, odeljak „Vizuelno osveženje i animacije”.

**What to build:** Blagi dijagonalni rez, pod uglom slojeva iz brenda, na prelazu iz prvog ekrana u Usluge i iz Načina rada u O nama. Ostale ivice ostaju ravne.

**Blocked by:** 02, 05

**Status:** done (čeka commit)

- [x] Rez ne seče sadržaj ni naslov sekcije na 375, 768 i 1440 px (provereno merenjem u Chrome-u: nijedan element ispod linije reza)
- [x] Skok preko sidra i dalje ostavlja naslov vidljiv (Usluge, O nama, Česta pitanja; SR i EN)
- [x] Rez je dekorativan i nema uticaja na čitač ekrana (samo CSS `clip-path`, bez elemenata u DOM-u)
- [x] Snimci prelaza za SR i EN (`screenshots/v2-07-*.png`, 375, 768 i 1440 px)
