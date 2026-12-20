# 19: Logovi bez sadržaja Upita

**What to build:** Podaci Klijenata i tajne ostaju zaštićeni: sadržaj Upita (ime, email, poruka) nikad ne ide u logove, loguju se samo ishod i Resend status, a API ključ se ne pojavljuje u klijentskom kodu.

**Blocked by:** 17 (Slanje preko Resend-a)

**Status:** done (čeka commit)

- [x] Test sa presretnutim logerom potvrđuje da se ime, email i poruka ne pojavljuju u logovima, za svaki ishod
- [x] Logovi sadrže samo ishod i Resend status
- [x] Posle `npm run build` API ključ ni naziv tajne promenljive ne postoje u klijentskim paketima
