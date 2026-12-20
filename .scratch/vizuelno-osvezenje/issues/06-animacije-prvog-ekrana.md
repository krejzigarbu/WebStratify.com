# 06: Animacije prvog ekrana

Specifikacija: `docs/spec/vizuelno-osvezenje-i-animacije.md`. Odluke: `docs/odluke.md`, odeljak „Vizuelno osveženje i animacije”.

**What to build:** Slogan se postepeno pojavljuje odmah po učitavanju (po redovima ili rečima), a zatim uvod i dugmad, jedno za drugim. Od `lg` se slojevi pri skrolovanju pomeraju sporije od teksta (parallax). Posle pojave naslova svetlo jednom pređe preko narandžastog sloja i ponavlja se kad se prvi ekran vrati u vidno polje. Nema stalne petlje.

**Blocked by:** 04, 05

**Status:** done (čeka commit)

- [x] Naslov ne čeka skrol i ne usporava prvi prikaz; bez JS-a je odmah vidljiv
- [x] Ispod `lg` i uz smanjeno kretanje nema parallaxa
- [x] Čitač ekrana čita slogan kao jednu celinu
- [x] Skrolovanje je bez seckanja (performance snimak)
- [x] Nema pomeranja rasporeda

## Beleške (2026-12-20)

- **Pojava po učitavanju** je čist CSS (`.pojava-ucitavanja` i `--i` u `app/globals.css`), ne Motion: kreće od prvog iscrtavanja i ne čeka JS paket. Reči slogana idu jedna za drugom (90 ms razmak), pa uvod, pa dva dugmeta. Važi samo uz `html[data-js]` (inline skripta u `<head>`, pre iscrtavanja) i bez smanjenog kretanja, pa bez JS-a nema treptaja i sve je odmah vidljivo. Izmereno na 1440 px: reči na pola providnosti od ~590 do ~820 ms, dugmad do ~1,1 s.
- **Čitač ekrana:** slogan je u `h1` jednom kao `sr-only` tekst, a reči (posebni elementi zbog animacije) su `aria-hidden`. Stablo pristupačnosti: `heading: „Od pretrage do odgovora.”`. Tačka ostaje u elementu poslednje reči, da se ne prelomi sama.
- **Parallax i svetlo** su u `components/SlojeviPrvogEkrana.tsx` (klijentski omotač, sliku renderuje server). Parallax: Motion `scroll()` vezan za prolaz sekcije kroz vrh ekrana, slojevi se spuste do 25 % svoje visine; u Chrome-u ide preko nativnog `ViewTimeline` (provereno), van glavne niti. Radi samo uz `(min-width: 64rem) and (prefers-reduced-motion: no-preference)` i prati promenu tog uslova.
- **Svetlo:** traka pređe jednom (1,2 s, `ease-ulaz-izlaz`) kad je pola detalja u ekranu, prvi put tek kad se završe animacije slogana (`[data-slogan]`), pa ponovo pri svakom povratku. Vidi se samo preko narandžastog sloja: maska `public/brand/layers-detalj-maska.png` (7 kB) izvedena je iz `layers-detalj.png` (alfa = udeo narandžaste, `(R − G − 50) · 3`, pola rezolucije) i postavljena kao slika (cover, desno), kao i sama slika.
- **Provera u headless Chrome-u:** 1440 i 1024 px parallax radi (posle 300 px skrola slojevi pomereni 75 px), na 1023 i 375 px nema transformacije; uz smanjeno kretanje sve je odmah vidljivo, bez parallaxa i svetla; bez JS-a sve vidljivo (snimak isti kao pre). CLS 0,0000 u svim scenarijima (SR, EN, 1440, 1024, 1023, 375, smanjeno kretanje). Skrol točkićem 1200 px: 0 long task-ova. Bez grešaka u konzoli.
- **Dodatni klijentski JS:** skripte na `/` posle tiketa 04: 186,8 kB gzip, sada 190,6 kB gzip (**+3,8 kB**; ukupno od Motion-a i animacija +8,3 kB, ispod cilja od ~35 kB).
- `npm test` (30/30), lint, provera tipova i build prolaze.
- **LCP** (posle pregleda koda): element je u svim merenjima slika slojeva, a ne slogan. Tri učitavanja po scenariju: 1440 px sa animacijom 440–464 ms, bez nje (smanjeno kretanje) 264–596 ms; 375 px sa animacijom 456–620 ms, bez nje 380–628 ms. Pojava slogana ne pomera LCP.
- Ispravke iz pregleda koda:
  - gašenje parallaxa (suženje ispod `lg` ili uključeno smanjeno kretanje) briše inline `transform` koji Motion upiše pri odvajanju; ranije su slojevi ostajali spušteni (provereno: 1440 → 1000 px daje `none`, povratak na 1440 vraća parallax);
  - svetlosni prelaz koji je u toku se ne prekida ponovnim ulaskom u ekran;
  - razmak niza pojave po učitavanju je token `--razmak-pojave-ucitavanja` (90 ms, obrazloženje uz token);
  - `smanjenoKretanje()` je zajednički u `components/animacija.ts` (koristi ga i `PojavaSekcije`);
  - slogan se deli na reči na jednom mestu;
  - izuzetak „tokeni na dva mesta” u `docs/odluke.md` dopunjen novim vrednostima.
- Svetlo radi i ispod `lg`, preko trake slojeva na telefonu (vlasnik, 2026-12-20); `lg` ograničava samo parallax.
- Napomena: slogan je u HTML-u dvaput (`sr-only` i vidljive reči), što je uobičajen obrazac za čitače ekrana; kopiranje celog naslova može da uhvati oba.
