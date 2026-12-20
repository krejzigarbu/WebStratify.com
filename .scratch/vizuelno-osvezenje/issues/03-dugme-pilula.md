# 03: Dugme-pilula sa strelicom

Specifikacija: `docs/spec/vizuelno-osvezenje-i-animacije.md`. Odluke: `docs/odluke.md`, odeljak „Vizuelno osveženje i animacije”.

**What to build:** Zajednički stil dugmeta: zaobljena pilula sa strelicom ↗ (sopstveni SVG), u glavnoj (narandžastoj) i sporednoj (sa okvirom) varijanti. Na hover-u se dugme blago podigne, senka omekša, a strelica se pomeri dijagonalno. Preko glavne varijante svetlo pređe jednom. Sve je urađeno u CSS-u. Primenjeno na oba dugmeta prvog ekrana.

**Blocked by:** 01

**Status:** done (čeka commit)

- [x] Visina je najmanje 48 px i fokus je jasno vidljiv
- [x] Strelica je skrivena od čitača ekrana
- [x] Uz smanjeno kretanje nema pomeranja ni svetlosnog prelaza
- [x] Hover se ne pokreće na dodir (samo uz pokazivač sa hover-om)
- [x] Lint i build prolaze; snimak prvog ekrana (`screenshots/v2-03-*.png`)
