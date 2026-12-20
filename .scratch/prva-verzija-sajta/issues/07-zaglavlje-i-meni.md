# 07: Zaglavlje i meni

**What to build:** Klijent u zaglavlju vidi logo (klik vraća na vrh stranice) i meni sa stavkama Usluge, Način rada, O nama i Kontakt (EN: Services, Process, About, Contact) koje vode na lokalizovana sidra. Kad skoči na sekciju, zaglavlje ne prekriva njen naslov. Stavke menija nema „Primer rada” (ADR 0001).

**Blocked by:** 04 (Engleska stranica na `/en`)

**Status:** done (čeka commit)

- [x] Klik na logo vraća na vrh na oba jezika
- [x] Četiri stavke menija vode na odgovarajuće sekcije na oba jezika
- [x] Naslov sekcije je vidljiv ispod zaglavlja posle skoka
- [x] Logo koristi varijantu za odgovarajuću podlogu, bez izmena
- [x] Meni je dostupan tastaturom, sa vidljivim fokusom

Urađeno: komponenta `components/Zaglavlje.tsx` (serverska, bez klijentskog JS-a), uključena u `Stranica.tsx` iznad `<main>`.
- Stavke menija su u `kljuceviMenija` (`content/tip.ts`), podskup `kljuceviSekcija` bez česta pitanja. Tekstovi su u `zaglavlje.meni` za sr/en, odvojeno od naslova sekcija, jer su naslovi duži (npr. „How we work” naspram „Process”). `zaglavlje.oznakaMenija` je `aria-label` za `<nav>`.
- Logo je `public/brand/logo-on-dark.svg` bez izmena, kroz `next/image` (SVG se automatski ne optimizuje), sa `alt` „WebStratify”. Link vodi na `#top`, koji po HTML specifikaciji ide na vrh stranice.
- Zaglavlje je `sticky` na tamnoj podlozi. `scroll-padding-top` na `html` (`globals.css`) koristi tokene `--spacing-zaglavlje` (4rem, red loga, od md i ceo red) i `--spacing-zaglavlje-usko` (ispod md: zbir sa `--spacing-zaglavlje-meni`, 2.5rem). Kad se u tiketu 08 doda dugme menija, zaglavlje će svuda imati jedan red, pa token za usko treba ukloniti.
- Fokus je narandžasti okvir od 2 px, isti za logo i stavke.
- Logo i meni su poravnati sa tekstom prvog ekrana (isti `px-gutter` / `max-w-content` raspored).

Provereno kroz Chrome DevTools protokol (`screenshots/07-*.png`) na 375, 768 i 1440 px, sr i en: klik na svaku stavku postavlja tačan hash, a naslov sekcije je ispod zaglavlja i na ekranu. Logo vraća na `scrollY = 0`. Tab redom fokusira logo i četiri stavke, svaku sa vidljivim okvirom. Horizontalnog skrolovanja nema.

Posle pregleda:
- Visine redova u komponenti su sada tokeni (`h-zaglavlje`, `h-zaglavlje-meni`), a `--spacing-zaglavlje-usko` je njihov `calc` zbir. Visina je tako zapisana na jednom mestu.
- Za `scroll-padding-top` umesto zakucanih `48rem` koristi se `@variant md`, isti prelom kao u komponenti.
- `priority` je zastareo od Next.js 16 (dokumentacija `next/image`), pa je logo prešao na `loading="eager"`. Logo nije LCP element, pa `preload` nije potreban.
- Logo je statički import (dimenzije iz fajla, kao u `PrviEkran`). SVG se i dalje servira bez optimizacije.
- Za tiket 09: logo upisuje `#top` u URL. Prekidač ga treba tretirati kao nepoznat hash (vrh druge verzije), pa ovaj slučaj vredi proveriti.
