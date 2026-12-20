# 09: Aktivna sekcija u meniju

Specifikacija: `docs/spec/vizuelno-osvezenje-i-animacije.md`. Odluke: `docs/odluke.md`, odeljak „Vizuelno osveženje i animacije”.

**What to build:** Narandžasta linija klizi ispod stavke menija za sekciju koja je trenutno u vidnom polju, i pri skrolovanju i pri skoku preko sidra. Aktivna sekcija se određuje posmatranjem sekcija u vidnom polju.

**Blocked by:** 04, 08

**Status:** done (čeka commit)

- [x] Aktivna stavka je označena i za čitače ekrana (npr. `aria-current`)
- [x] U prvom ekranu nijedna stavka nije aktivna
- [x] Uz smanjeno kretanje linija skače bez klizanja
- [x] Radi u SR i EN, sa lokalizovanim sidrima
