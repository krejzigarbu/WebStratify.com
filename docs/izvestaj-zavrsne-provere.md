# Izveštaj završne provere (tiket 25, 20.12.2026)

Proveren produkcioni build (`next build` + `next start`) u Chrome-u (headless, preko DevTools protokola).

## Režim forme

**Forma sada radi u mailto režimu.** Na serveru nisu podešene promenljive okruženja, pa forma ne šalje mejl.
Klijentu jasno kaže da Upit nije poslat i nudi „Otvori mejl aplikaciju” i „Kopiraj tekst poruke”. Nikad ne prikazuje lažno „Poslato”.
Tokom provere nije poslat nijedan stvaran mejl (nema `.env` fajla ni promenljivih okruženja za Resend).

### Šta nedostaje za direktno slanje
1. **Resend nalog i API ključ** (`re_…`), sa pravom slanja.
2. **Verifikovan domen** u Resend-u: DNS zapisi (SPF, DKIM, po želji DMARC) za poddomen, npr. `send.webstratify.com`, upisani u Hostinger DNS. Slanje počinje kad Resend prikaže domen kao „Verified”.
3. **Promenljive okruženja na Vercel-u** (Production, a po želji i Preview):
   - `RESEND_API_KEY`: ključ iz koraka 1;
   - `CONTACT_FROM`: pošiljalac na domenu verifikovanom u koraku 2, npr. `WebStratify <forma@send.webstratify.com>` (adresa na `webstratify.com` radi samo ako je verifikovan i sam taj domen);
   - `CONTACT_TO`: `info@webstratify.com`.
   Ako bilo koja nedostaje, forma ostaje u mailto režimu. Promena važi posle novog deploy-a.
4. Posle podešavanja: jedan probni Upit sa objavljenog sajta i provera da je stigao u info@ sanduče sa Reply-To adresom posetioca.

## Rezultati

| Provera | Rezultat |
|---|---|
| `prefers-reduced-motion` | Bez prelaza i animacija (svi `transition-duration` su 0s); skrolovanje je `auto`, glatkog skrolovanja nema ni inače |
| Kontrast teksta | Svi parovi ≥ 4,5:1, uključujući hover stanja i stranicu 404. Najslabiji je taman tekst na narandžastom dugmetu, i obrnuto, sa 5,31:1. Ispravljeno: male oznake (`olive/70`, 4,2–4,4:1) → `olive/80` (5,5–5,8:1). Brojevi su izračunati iz tokena, a ne iz automatskog obilaska stranice, jer on pogrešno čita boje sa providnošću. Izuzetak po WCAG-u: onemogućeno dugme „Pošaljite upit” tokom slanja (`opacity-60`) |
| Kontrast okvira polja (3:1) | Ispravljeno: `olive/30` (1,6:1) → `olive/60` (najmanje 3,2:1) |
| Tastatura, 1440 px | Tab redom: logo, meni, SR/EN, oba dugmeta, tri „Zanima me ova usluga”, email, sva polja, dugme, email u podnožju. Fokus je vidljiv svuda (okvir od 2 px). Linkovi na stranici 404 dobili su isti narandžasti okvir |
| Tastatura, 375 px | Enter otvara meni, Tab prolazi kroz stavke, Escape zatvara meni i vraća fokus na dugme, Enter na stavci vodi na sekciju i zatvara meni |
| SR/EN prekidač | Enter na `/#usluge` vodi na `/en#services` |
| Forma tastaturom | Prazno slanje: četiri greške, fokus na prvom polju. Popunjeno: mailto režim, a „Kopiraj” javlja da je tekst kopiran |
| Spoljni zahtevi i kolačići | Na stranici samo sopstveni domen, bez kolačića i analitike. Jedini spoljni poziv u kodu je Resend API na serveru |
| `npm run lint`, `npm test` (30/30), `npm run build` | Prolaze |
| Snimci | `screenshots/25-{sr,en}-{375,768,1440}.png` (cela stranica) i snimci menija i forme; `screenshots/` je u `.gitignore` |

## Napomene
- `next build` ispisuje upozorenje da `metadataBase` nije postavljen. Upozorenje se odnosi na korak u kome Next rešava sliku iz `opengraph-image` na nivou layouta. Konačan HTML je ipak ispravan: `og:image` je `https://webstratify.com/…` na obe verzije.
- Ostaje otvoreno (tiketi 08/09): bez JS-a, ispod md, meni i SR/EN prekidač nisu dostupni.
