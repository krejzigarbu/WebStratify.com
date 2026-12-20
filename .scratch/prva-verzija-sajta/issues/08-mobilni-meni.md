# 08: Mobilni meni

**What to build:** Klijent na telefonu otvara i zatvara meni dodirom. Korisnik tastature ga zatvara tasterom Escape, a fokus ostaje predvidiv: posle zatvaranja vraća se na dugme menija, a izbor stavke zatvara meni i vodi na sekciju.

**Blocked by:** 07 (Zaglavlje i meni)

**Status:** done (čeka commit)

- [x] Na uskom ekranu meni je skriven iza dugmeta koje ga otvara i zatvara
- [x] Dugme ima pristupačan naziv i stanje (otvoren/zatvoren)
- [x] Escape zatvara meni i vraća fokus na dugme
- [x] Izbor stavke zatvara meni i vodi na sekciju
- [x] Klijentski JavaScript ograničen je na ovaj interaktivni deo

Urađeno: klijentska komponenta `components/MobilniMeni.tsx` (`"use client"`) obuhvata `<nav>`, dugme i panel sa stavkama. Stavke (`<ul>`) renderuje serverski `Zaglavlje.tsx` i prosleđuje ih kao `children`, pa je u klijentskom paketu samo stanje otvoren/zatvoren, Escape i zatvaranje na izbor stavke.
- Ispod md: dugme 44×44 px (ikonica tri crte / X), naziv „Meni” / „Menu” (`zaglavlje.dugmeMenija`, sr-only tekst), stanje kroz `aria-expanded`, `aria-controls` na panel. Panel je `absolute` ispod zalepljenog zaglavlja, preko sadržaja.
- Od md: dugme je skriveno, panel je `md:static md:block`, stavke u redu sa logom kao u tiketu 07.
- Escape (slušalac na `document` samo dok je meni otvoren) zatvara meni i vraća fokus na dugme. Klik na link u panelu zatvara meni, a sidro vodi na sekciju.
- Zaglavlje sada svuda ima jedan red od 4rem: uklonjeni su tokeni `--spacing-zaglavlje-meni` i `--spacing-zaglavlje-usko`, `scroll-padding-top` je samo `--spacing-zaglavlje`.
- Klasa fokusa je u `components/fokus.ts`, jer je dele serverska i klijentska komponenta.
- Bez JavaScript-a stavke ispod md ostaju skrivene (dugme ne radi). Prihvaćeno, jer je klijentski JS za mobilni meni predviđen specifikacijom.

Provereno kroz Chrome DevTools protokol (`screenshots/08-*.png`) na produkcionom buildu, sr i en: na 375 px meni je zatvoren, dodir otvara i zatvara, Tab sa loga dolazi na dugme, Enter otvara i Tab ulazi u stavke, Escape zatvara i fokus je na dugmetu, izbor „Kontakt” zatvara meni, postavlja hash i naslov je ispod zaglavlja. Na 768 i 1440 px dugme je skriveno, stavke su vidljive, zaglavlje je 64 px. Horizontalnog skrolovanja nema.

Posle pregleda:
- Meni se zatvara i kad fokus (Tab) napusti `<nav>`, i na dodir van menija. Ranije je otvoren panel mogao da prekrije fokusirani element ispod sebe.
- Prelaz na širinu od md naviše zatvara meni (dugme je tada skriveno), pa se pri suženju meni ne pojavljuje već otvoren.
- Prop `oznakaDugmeta` je preimenovan u `dugmeMenija`, isto kao polje u sadržaju.
- Otvoreno za odluku: bez JS-a (ili pre hidratacije) stavke ispod md su skrivene. Moguće rešenje je `<noscript>` stil koji ih prikazuje.
- Provera je dopunjena ovim slučajevima. Svih 32 provere prolaze na sr i en.
