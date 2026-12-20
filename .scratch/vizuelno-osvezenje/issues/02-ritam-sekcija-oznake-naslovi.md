# 02: Ritam sekcija, oznake i naslovi-fraze

Specifikacija: `docs/spec/vizuelno-osvezenje-i-animacije.md`. Odluke: `docs/odluke.md`, odeljak „Vizuelno osveženje i animacije”.

**What to build:** Zajednički omotač sekcije dobija tamnu ili krem podlogu po fiksnom rasporedu: Usluge krem, Način rada taman sa tačkastom mrežom, O nama krem, Česta pitanja krem, Kontakt taman. Svaka sekcija dobija malu oznaku sa narandžastim rombom (postojeći kratki naziv) i ispod nje naslov-frazu (`h2`). Tekstovi su u SR i EN sadržaju, a tip sadržaja javlja ako neki nedostaje. Tekst i okviri na tamnim sekcijama imaju dovoljan kontrast.

**Blocked by:** 01

**Status:** done (čeka commit)

- [x] Raspored podloga je opisan na jednom mestu, uz ključeve sekcija
- [x] Naslovi: Usluge „Kako vam pomažemo?” / „How we help”; Način rada „Od razgovora do predaje.” / „From first call to handover.”; O nama „Mali tim, jasna odgovornost.” / „A small team, clear ownership.”; Česta pitanja „Pre nego što pišete.” / „Before you get in touch.”; Kontakt zadržava postojeći naslov
- [x] Oznaka nije naslov; romb je dekorativan (`aria-hidden`); `aria-labelledby` pokazuje na `h2`
- [x] Meni i dalje koristi kratke nazive
- [x] Kontrast na tamnim sekcijama je najmanje 4,5:1 za tekst i 3:1 za okvire polja i dugmadi; ukrasne crte i okviri kartica (`okvir-tamni`) nemaju zahtev za kontrast (vlasnik, 2026-12-20)
- [x] Lint, build i snimci za SR i EN na 375, 768 i 1440 px
