# 04: Engleska stranica na `/en`

**What to build:** Na `/en` postoji engleska verzija iste stranice, kao posebna grupa ruta sa svojim root layoutom i `<html lang="en">` u serverskom HTML-u. Engleski modul tekstova ima isti oblik kao srpski, pa build pada ako engleskom nešto nedostaje. Sekcije imaju engleske id-jeve (npr. `services`, `process`, `about`, `faq`, `contact`). Tekst je prirodan engleski, ne doslovan prevod (slogan: „From search to reply.”).

**Blocked by:** 03 (Srpska stranica na `/` sa kosturom sekcija)

**Status:** done (čeka commit)

- [x] `/en` se renderuje sa `<html lang="en">` u serverskom HTML-u
- [x] Engleski modul tekstova zadovoljava isti tip kao srpski
- [x] Uklanjanje jednog ključa iz engleskog modula ruši proveru tipova (provereno ručno, pa vraćeno)
- [x] Sekcije na `/en` imaju engleske id-jeve
- [x] Nema middleware-a ni i18n biblioteke
- [x] `npm run lint` i `npm run build` prolaze

Napomena iz pregleda tiketa 03: bez gornjeg `app/layout.tsx` ugrađena 404 stranica nema `lang` ni stilove. Sa dva root layouta rešenje je `app/global-not-found.tsx` + `experimental.globalNotFound` (vidi `node_modules/next/dist/docs/app/api-reference/file-conventions/not-found.md`).

Urađeno: engleski tekstovi su u `content/en.ts` (`satisfies Sadrzaj`), root layout je `app/(en)/layout.tsx`, stranica je `app/(en)/en/page.tsx` i koristi zajedničku `Stranica`. Globalna 404 je `app/global-not-found.tsx` (uključen je `experimental.globalNotFound`). Pošto jezik nepoznate adrese nije poznat, stranica je dvojezična: `lang="sr"`, a engleski red ima `lang="en"`. Provereno na `next start`: `/` vraća `lang="sr"`, `/en` vraća `lang="en"` sa id-jevima services/process/about/faq/contact, nepoznata adresa vraća 404 sa `lang` i stilovima.

Posle pregleda: tekstovi 404 stranice su prebačeni u module tekstova (`nePostoji` u `Sadrzaj`, pa ih proverava i provera tipova). Komentar u `en.ts` je na srpskom, komponenta je preimenovana u `Pocetna`, a engleski uvod je doteran. Ostavljeno za kasnije: veza jezik → početna adresa (`/`, `/en`) za sada je upisana direktno u kod 404 stranice. Tiket 09 (prekidač) treba da je izdvoji na jedno mesto. Pravopis: vlasnik je izabrao britanski engleski (zapisano u `docs/odluke.md`).
