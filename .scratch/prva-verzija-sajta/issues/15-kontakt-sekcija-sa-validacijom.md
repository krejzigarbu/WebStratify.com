# 15: Kontakt sekcija sa validacijom

**What to build:** Klijent u kontakt sekciji vidi formu sa vidljivim oznakama polja (ime, email, Oblast saradnje, poruka), gde lista oblasti sadrži i „Potrebna mi je preporuka”, a adresa info@webstratify.com je uvek vidljiva i klikabilna. Kad pošalje neispravan Upit, uz svako pogrešno polje vidi jasnu poruku na jeziku stranice.

Uvodi se serverski modul „pošalji Upit”: jedna funkcija prima podatke forme i okruženje (zavisnosti se ubacuju spolja) i vraća ishod. Ovaj tiket pokriva ishod `nevalidno` (greške po poljima, sa ključevima poruka koje UI lokalizuje). Forma ga poziva preko Server Action-a. Dodaje se test skripta u package.json (`node --test`, bez novih zavisnosti), ovo su prvi testovi u projektu.

**Blocked by:** 04 (Engleska stranica na `/en`)

**Status:** done (čeka commit)

- [x] Forma ima vidljive oznake za sva četiri polja, na oba jezika
- [x] Lista oblasti sadrži tri Oblasti saradnje i „Potrebna mi je preporuka”
- [x] Email adresa je vidljiva, mailto i lako se kopira
- [x] Prazna ili neispravna polja vraćaju `nevalidno` sa greškom po polju
- [x] Greške su prikazane uz polje, povezane sa njim za čitače ekrana, na jeziku stranice
- [x] `npm test` pokreće testove validacije i oni prolaze
- [x] Pročitan je vodič za Server Actions / forme u dokumentaciji instaliranog Next.js-a
