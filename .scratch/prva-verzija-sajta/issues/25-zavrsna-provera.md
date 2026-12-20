# 25: Završna provera

**What to build:** Sajt je proveren kao celina i spreman za objavljivanje. Animacije poštuju prefers-reduced-motion, kontrast je dovoljan (posebno taman tekst na narandžastom dugmetu), ceo sajt se koristi tastaturom, a snimci ekrana potvrđuju izgled na oba jezika. Na kraju vlasnik dobija izveštaj koji režim forme radi i šta nedostaje za direktno slanje.

**Blocked by:** 01–24 (svi ostali tiketi)

**Status:** done (čeka commit)

- [x] Sa prefers-reduced-motion nema animacija ni glatkog skrolovanja
- [x] Svi parovi teksta i pozadine imaju kontrast najmanje 4.5:1 (veliki tekst 3:1)
- [x] Ceo sajt (meni, prekidač, forma, kopiranje) radi tastaturom, sa vidljivim fokusom
- [x] Snimci ekrana kroz Chrome na 375, 768 i 1440 px, za `/` i `/en`, u `screenshots/`
- [x] `screenshots/` je u `.gitignore`
- [x] `npm run lint`, `npm test` i `npm run build` prolaze
- [x] Nema analitike, kolačića ni spoljnih servisa osim Resend-a
- [x] Izveštaj navodi režim forme i šta nedostaje za direktno slanje (Resend ključ, verifikovan domen, promenljive okruženja na Vercel-u)
- [x] Tokom provere nisu poslati stvarni mejlovi

Izveštaj: `docs/izvestaj-zavrsne-provere.md`.
