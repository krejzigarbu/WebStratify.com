# 18: Zaštita od spama i duplikata

**What to build:** Agencija ne dobija spam ni duplikate. Forma ima skriveno polje (honeypot) i šalje vreme učitavanja; Upit sa popunjenim skrivenim poljem ili poslat brže od 3 s dobija ishod `spam`, koji spolja izgleda kao uspeh ali ništa ne šalje. Dugme „Pošalji” je onemogućeno dok slanje traje, pa dvostruki klik ne šalje dva Upita. Bez reCAPTCHA i Turnstile-a.

**Blocked by:** 15 (Kontakt sekcija sa validacijom)

**Status:** done (čeka commit)

- [x] Popunjeno skriveno polje → `spam`, fetch nije pozvan (test)
- [x] Slanje brže od 3 s → `spam`, fetch nije pozvan (test sa zadatim vremenom)
- [x] Skriveno polje nije vidljivo ni dostupno čitačima ekrana i tastaturi
- [x] Dugme je onemogućeno dok slanje traje; dvostruki klik daje jedan poziv
