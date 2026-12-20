# 06: Prvi ekran na telefonu

**What to build:** Klijent na telefonu vidi čitljiv prvi ekran: kadar i redosled sadržaja su prilagođeni uskom ekranu (tekst, dugmad, pa detalj slojeva), bez horizontalnog skrolovanja i bez teksta preko narandžastih ivica.

**Blocked by:** 05 (Prvi ekran na širokom ekranu)

**Status:** done (čeka commit)

- [x] Na 375 px nema horizontalnog skrolovanja
- [x] Slogan, uvod i dugmad vidljivi su pre detalja slojeva
- [x] Dugmad su dovoljno velika za dodir
- [x] Izgled je proveren i na 768 px

Urađeno u `components/PrviEkran.tsx`:
- Ispod 1024 px (`lg`) detalj slojeva je u toku stranice, posle teksta i dugmadi. To je traka visine 256 px (od `sm` 320 px), sa `object-right`, koja se pri vrhu maskom stapa u tamnu pozadinu. Od `lg` naviše raspored je isti kao u tiketu 05: slika je apsolutna desno i stapa se ulevo.
- Detalj je u DOM-u posle teksta, pa i čitač ekrana i tastatura idu redom: naslov, uvod, dugmad.
- Visina prvog ekrana (`min(44rem, 90svh)`) važi tek od `lg`. Na telefonu bi inače gurnula detalj ispod ekrana.
- Dugmad: zajednička klasa `dugme` (`min-h-12`, okvir na oba, glavno ima providan okvir), pa su oba visoka 50 px. Ispod `sm` dugmad su jedno ispod drugog, preko cele širine (335 px na 375).
- Slika se sad prikazuje na svim širinama, pa `loading="eager"` više ne preuzima sakrivenu sliku.

Provereno snimcima `screenshots/06-*.png` (sr/en na 375, 768, 1024 i 1440, sr na 1280). Snimci su pravljeni kroz Chrome DevTools protokol sa emulacijom širine, bez iframe-a. `scrollWidth` je na svakoj širini jednak širini prozora, pa nema horizontalnog skrolovanja.

Posle pregleda:
- Na 1024 px naslov je išao preko zelenog sloja, a do narandžaste trake je ostajalo oko 100 px. Sada detalj od `lg` do `xl` zauzima 2/5 širine (`lg:w-2/5 xl:w-1/2`), pa tekst ostaje na tamnoj pozadini. `sizes` je usklađen sa tim i sa `max-w-198`.
- Konstanta je preimenovana u `klaseDugmeta` i dobila je svoj komentar. Uz `pb-10` je objašnjeno zašto je donji odmak manji od `py-section`.
- Klase su izdvojene pre nego što se dugme pojavilo van prvog ekrana, jer okvir na oba dugmeta mora da bude zajednički. Konstanta je lokalna; zajednička komponenta treba tek kad se dugme pojavi u drugoj sekciji (npr. u kontakt formi).
- Ostaje otvoreno: na telefonu i tabletu sa DPR 2–3 detalj je uvećan iz izvora širokog 792 px, pa je mekši. Za oštriju sliku treba veći izvor (vidi tiket 05).
