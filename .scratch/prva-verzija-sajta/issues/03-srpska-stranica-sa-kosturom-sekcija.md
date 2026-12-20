# 03: Srpska stranica na `/` sa kosturom sekcija

**What to build:** Na `/` se umesto Next.js demoa prikazuje srpska stranica WebStratify sa praznim kosturom sekcija (prvi ekran, usluge, način rada, o nama, česta pitanja, kontakt, podnožje). `<html lang="sr">` je tačan već u serverskom HTML-u. Uvode se temelji sadržaja: jedan TypeScript tip oblika sadržaja, srpski modul tekstova, podaci o firmi na jednom mestu (ime, domen https://webstratify.com, email info@webstratify.com) i sekcije sa stabilnim internim ključem (services, process, about, faq, contact) i lokalizovanim id-jem (npr. `usluge`).

Prema ADR 0002: srpski je posebna grupa ruta sa svojim root layoutom, bez middleware-a i bez i18n biblioteke. Komponente su zajedničke i dobijaju sadržaj kao parametar.

**Blocked by:** 01 (Brend resursi i favicon), 02 (Dizajn tokeni i lokalni fontovi)

**Status:** done (čeka commit)

- [x] Na `/` nema demo sadržaja („Create Next App”, Vercel linkovi)
- [x] Demo resursi `next.svg` i `vercel.svg` su uklonjeni iz javnih resursa
- [x] Serverski HTML sadrži `<html lang="sr">`
- [x] Postoji tip oblika sadržaja, a srpski tekstovi su u jednom modulu koji ga zadovoljava
- [x] Podaci o firmi definisani su na jednom mestu
- [x] Svaka sekcija ima element sa lokalizovanim id-jem, izvedenim iz stabilnog ključa
- [x] Pročitan je vodič za root layoute / grupe ruta u dokumentaciji instaliranog Next.js-a
- [x] `npm run lint` i `npm run build` prolaze

Napomena: tip je `Sadrzaj` u `content/tip.ts` (ključevi u `kljuceviSekcija`), srpski tekstovi u `content/sr.ts`, podaci o firmi u `content/firma.ts`, zajednička komponenta `components/Stranica.tsx`. Root layout je `app/(sr)/layout.tsx`; gornji `app/layout.tsx` ne postoji. Privremena stranica `pregled-tokena` (tiket 02) je obrisana. Godina u podnožju ostaje za tiket 14 (sa `cacheComponents` traži `"use cache"`).
