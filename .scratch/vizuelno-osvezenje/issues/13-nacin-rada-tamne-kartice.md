# 13: Način rada: tamne kartice

Specifikacija: `docs/spec/vizuelno-osvezenje-i-animacije.md`. Odluke: `docs/odluke.md`, odeljak „Vizuelno osveženje i animacije”.

**What to build:** Četiri koraka Načina rada postaju kartice na tamnoj pozadini (svetlija površina, tanak svetli okvir), sa istim nagibom kao kartice usluga, i pojavljuju se jedna za drugom.

**Blocked by:** 02, 12

**Status:** done (čeka commit)

- [x] Tekst ima dovoljan kontrast na tamnoj pozadini (4,5:1); tanak okvir kartice (`okvir-tamni`) je ukras i nema zahtev za kontrast (vlasnik, 2026-12-20)
- [x] Redni brojevi ostaju vidljivi (narandžasta na `olive-deep` je u redu)
- [x] Raspored: 4 kolone na širokom, 2 na srednjem i jedna na uskom ekranu
- [x] Snimci na 375, 768 i 1440 px

## Beleške (2026-12-20)

- `components/NacinRada.tsx`: koraci su `KarticaSaNagibom` (`senka="tamna"`, `rounded-2xl border-okvir-tamni bg-povrsina-tamna p-6`) unutar `li data-pojava-clan`, a lista je u `PojavaGrupe`. Krupan `RedniBroj` kao kod usluga; crte iznad koraka uklonjene (linija dolazi u tiketu 14).
- `KarticaSaNagibom` dobila prop `senka` ("svetla" | "tamna"); novi token `shadow-meka-tamna-lg` (crna senka, vidljiva na olive-deep).
- `povrsina-tamna` je sada neprovidna (krem u olive-deep), da tačkasta mreža ne prosijava kroz karticu.
- `RedniBroj`: uklonjena nekorišćena mala varijanta (prop `velicina`).
- Provera (headless Chrome, `next start`): 4/2/1 kolona na 1440/768/375, SR i EN; grupa se pojavi (`gotovo`, opacity 1); kontrast meren: `cream/80` 8,56:1, naslov i broj 12,51:1, narandžasta tačka 4,58:1, okvir 1,52:1 (ukras); nagib na 1440 sa crnom senkom (opacity 1), posle izlaska ravna i bez senke. `npm test` (30/30), lint, tsc i build prolaze.
- Smanjeno kretanje: kartice odmah vidljive (opacity 1 pre skrola), miš ne naginje karticu i nema senke. Bez JS-a: sve četiri kartice vidljive.
- Snimci: `screenshots/v2-13-{sr,en}-{375,768,1440}-nacin-rada.png` i `v2-13-sr-1440-nagib.png`.
- Code review (standardi + spec), ispravljeno: zapis izuzetka crne senke i neprovidne površine u spisku tokena (`docs/odluke.md`) i u komentaru senki (`globals.css`), zastarela stavka o crtama iznad koraka, bullet tiketa 12 samo upućuje na tiket 13; dodati EN snimci na 375 i 768 px i provera smanjenog kretanja i rada bez JS-a.
- Otvoreno za vlasnika: (1) brojevi koraka su krem sa narandžastom tačkom (kao kod usluga), a ne ceo narandžasti broj; (2) `senka="tamna"` se bira ručno uz `bg-povrsina-tamna` (ništa ne sprečava pogrešnu kombinaciju); (3) za tiket 14: na md (2×2) linija ne može prirodno da prođe kroz sva četiri broja; (4) komentar `shadow-meka-lg` je ranije pominjao formu na tamnoj sekciji; na tamnoj podlozi ta senka se ne vidi, što treba imati u vidu u tiketu 16.
