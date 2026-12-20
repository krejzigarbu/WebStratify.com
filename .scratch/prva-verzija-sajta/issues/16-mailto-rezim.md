# 16: Mailto režim (`nije_podeseno`)

**What to build:** Dok direktno slanje nije podešeno (nema API ključa), Klijent koji pošalje ispravan Upit ne vidi lažno „Poslato”. Forma mu jasno kaže da direktno slanje trenutno nije dostupno i nudi dugme „Otvori mejl aplikaciju” sa pravilno kodiranim mailto-om (primalac info@webstratify.com, naslov, telo sa imenom, oblašću i porukom), uz objašnjenje da šalje iz svoje aplikacije i dugme za kopiranje teksta poruke.

**Blocked by:** 15 (Kontakt sekcija sa validacijom)

**Status:** done (čeka commit)

- [x] Bez API ključa modul vraća `nije_podeseno` i ne poziva fetch (test)
- [x] UI prikazuje objašnjenje i „Otvori mejl aplikaciju”, na oba jezika
- [x] Mailto je pravilno kodiran (dijakritici, novi redovi, specijalni znaci)
- [x] Dugme za kopiranje kopira tekst poruke i potvrđuje kopiranje
- [x] Nigde se ne prikazuje „Poslato”
