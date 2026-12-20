---
title: Vizuelno osveženje i animacije sajta WebStratify
labels: [ready-for-agent]
datum: 2026-12-20
izvori: docs/odluke.md (odeljak „Vizuelno osveženje i animacije”), docs/adr/0001, docs/adr/0002, GLOSSARY.md, reference/
---

# Vizuelno osveženje i animacije sajta WebStratify

## Problem Statement

Prva verzija sajta radi, ali izgleda mirno i ravno. Posle tamnog prvog ekrana sve sekcije stoje na istoj krem podlozi, naslovi su skromni, a kartice i dugmad su jednostavni pravougaonici. Ništa se ne pomera. Sajt zato ne prenosi utisak savremene agencije koja radi i AI automatizaciju, iako LinkedIn identitet (presavijeni maslinasti slojevi sa narandžastom linijom) to već obećava.

**Klijent** koji poredi agencije za nekoliko sekundi odlučuje da li mu deluje profesionalno, i taj prvi utisak sada ne ide u korist agencije. Vlasnik agencije hoće sajt koji izgleda premium, ali ne sme biti spor, težak za korišćenje ili nečitljiv na telefonu.

## Solution

Ista jednostrana stranica (SR na `/`, EN na `/en`) sa istim sadržajem i istom formom za **Upit** dobija nov izgled: spoj „Premium Dark” i „AI Agency” stila. Sekcije se smenjuju između tamne maslinaste i krem podloge. Naslovi su krupni i zbijeni, a ima dovoljno praznog prostora. Senke su meke, a kartice imaju dubinu. Prvi ekran zauzima ceo ekran, sa velikim dijagonalnim slojevima i narandžastim svetlom.

Animacije su odmerene:
- naslov se pojavljuje postepeno;
- pozadina ima blag parallax;
- svetlo prelazi preko narandžastog sloja;
- sekcije i kartice se pojavljuju dok se skroluje, jedna za drugom;
- kartice imaju blag 3D nagib;
- dugmad imaju elegantne hover efekte;
- navigacija je glatka i prati aktivnu sekciju;
- strelice i ikonice se diskretno pomeraju.

Sve radi i bez JavaScript-a i uz smanjeno kretanje. Sav sadržaj je tada odmah vidljiv.

Reference iz `reference/` služe samo kao vizuelna inspiracija. ADR 0001 ostaje na snazi: nema interaktivne demonstracije ni sekcije „Primer rada”.

## User Stories

### Prvi utisak
1. Kao Klijent, želim da prvi ekran zauzme ceo ekran tamnom maslinastom pozadinom i krupnim slojevima, da bih odmah stekao utisak ozbiljne, savremene agencije.
2. Kao Klijent, želim da se slogan „Od pretrage do odgovora.” pojavi postepeno, odmah po učitavanju, da bi mi pažnja prvo otišla na glavnu poruku.
3. Kao Klijent, želim da tačka na kraju slogana bude narandžasta, da bi poruka imala prepoznatljiv detalj brenda.
4. Kao Klijent, želim da posle naslova uvod i dugmad uđu jedno za drugim, da bih ih pročitao prirodnim redom.
5. Kao Klijent, želim da svetlo jednom pređe preko narandžastog sloja posle pojave naslova, da bi slika delovala živo, ali da mi ne odvlači pažnju dok čitam.
6. Kao Klijent, želim da se svetlosni prelaz ponovi kad se vratim na vrh stranice, da bi povratak delovao isto kao prvi dolazak.
7. Kao Klijent na računaru, želim da se slojevi u pozadini pri skrolovanju pomeraju sporije od teksta, da bi stranica imala dubinu.
8. Kao Klijent, želim traku „Digitalni marketing ◆ Sajtovi i SEO ◆ AI automatizacija” na dnu prvog ekrana, da bih odmah video tri **Oblasti saradnje**.
9. Kao Klijent na računaru, želim „↓ Usluge” sa strelicom koja blago pulsira u donjem desnom uglu, da bih znao da ispod ima još sadržaja.
10. Kao Klijent na telefonu, želim da prvi ekran ostane čitljiv: tekst, dugmad, pa traka slojeva ispod, bez parallaxa, da se ništa ne preklapa niti seče.

### Zaglavlje i navigacija
11. Kao Klijent, želim da zaglavlje bude providno iznad prvog ekrana, da slojevi i naslov dišu.
12. Kao Klijent, želim da zaglavlje posle skrolovanja dobije poluprovidnu tamnu pozadinu sa zamućenjem i tankom linijom, da meni ostane čitljiv preko svake sekcije.
13. Kao Klijent, želim da narandžasta linija klizi ispod stavke menija za sekciju u kojoj se nalazim, da uvek znam gde sam na stranici.
14. Kao Klijent, želim da klik na stavku menija glatko odskroluje do sekcije, a da naslov sekcije ne ostane ispod zaglavlja.
15. Kao Klijent na telefonu, želim da se mobilni meni otvori blagim spuštanjem i bledenjem, a stavke se pojave jedna za drugom, da otvaranje deluje uglađeno.
16. Kao Klijent koji koristi tastaturu, želim da mobilni meni i dalje radi kao do sada (Escape, fokus, zatvaranje pri izboru), da mi animacija ništa ne oduzme.
17. Kao Klijent, želim da SR/EN prekidač i dalje čuva sekciju u kojoj sam, da promena jezika ne prekine čitanje.

### Ritam sekcija i naslovi
18. Kao Klijent, želim da se tamne i krem sekcije smenjuju (prvi ekran tamno, Usluge krem, Način rada tamno, O nama i Česta pitanja krem, Kontakt tamno, podnožje tamno), da stranica ima ritam i da su delovi jasno odvojeni.
19. Kao Klijent, želim blagi dijagonalni rez na prelazu iz prvog ekrana u Usluge i iz Načina rada u O nama, da prelazi ponove ugao slojeva iz brenda.
20. Kao Klijent, želim da ostale ivice sekcija budu ravne, da efekat ne postane šablon.
21. Kao Klijent, želim malu oznaku sa narandžastim rombom (npr. „◆ USLUGE”) iznad svakog naslova sekcije, da brzo prepoznam o kojem delu je reč.
22. Kao Klijent, želim krupne naslove-fraze ispod oznaka („Kako vam pomažemo?”, „Od razgovora do predaje.”, „Mali tim, jasna odgovornost.”, „Pre nego što pišete.”, „Šta biste želeli da unapredite?”), da me sajt oslovljava, a ne samo nabraja delove.
23. Kao Klijent koji čita na engleskom, želim iste oznake i naslove na britanskom engleskom („How we help”, „From first call to handover.”, „A small team, clear ownership.”, „Before you get in touch.”), da obe verzije budu jednako dorađene.
24. Kao vlasnik agencije, želim da su novi naslovi i oznake u istim fajlovima sa tekstovima kao ostatak sadržaja, da ih kasnije sam menjam bez diranja komponenti.
25. Kao Klijent, želim da se oznaka, naslov i uvod sekcije pojave blago i jedno za drugim kad sekcija uđe u ekran, da stranica deluje živo dok skrolujem.
26. Kao Klijent, želim da se romb u oznaci blago okrene pri pojavljivanju, da detalj brenda bude primetan, ali diskretan.

### Usluge
27. Kao Klijent, želim da svaka od tri Oblasti saradnje zadrži problem, isporuke, primer i link „Zanima me ova usluga”, da mi novi izgled ništa ne oduzme od sadržaja.
28. Kao Klijent, želim da kartice usluga imaju krupan broj (01, 02, 03), tanke linije i okruglu strelicu ↗, da deluju sređeno i lako se skeniraju.
29. Kao Klijent, želim da kartice usluga uđu jedna za drugom kad stignem do sekcije, da bih ih čitao redom.
30. Kao Klijent na računaru, želim da se kartica blago nagne prema mišu i dobije mekšu, dublju senku, da deluje opipljivo.
31. Kao Klijent na računaru, želim da se strelica u krugu pomeri dijagonalno kad pređem preko kartice ili linka, da znam da je klikabilno.
32. Kao Klijent na telefonu, želim kartice bez nagiba, da dodir ne izaziva čudne pomeraje.
33. Kao Klijent, želim da blok sa vrstama saradnje (**Jednokratna izrada**, **Mesečno održavanje**) bude u istom novom stilu, da se uklopi uz kartice.
34. Kao Klijent, želim da „Zanima me ova usluga” i dalje izabere Oblast saradnje u formi, da animacije ne pokvare taj tok.

### Način rada
35. Kao Klijent, želim da četiri koraka budu kartice na tamnoj pozadini sa tačkastom mrežom, da sekcija izgleda kao promišljen proces.
36. Kao Klijent, želim da se narandžasta vremenska linija iscrtava kroz brojeve koraka dok skrolujem, da osetim tok saradnje od razgovora do predaje.
37. Kao Klijent na telefonu, želim da vremenska linija bude uspravna uz kartice, da tok bude jasan i na uskom ekranu.
38. Kao Klijent na računaru, želim isti blag 3D nagib na karticama koraka kao kod usluga, da stranica bude dosledna.

### O nama i Česta pitanja
39. Kao Klijent, želim da istaknuta rečenica i tri tržišta u „O nama” uđu postepeno, jedno za drugim, da se tekst čita smireno.
40. Kao Klijent, želim da narandžasta crta uz svako tržište bude dovoljno vidljiva, da lista bude pregledna.
41. Kao Klijent, želim da pitanja i odgovori ostanu uvek vidljivi (bez sklapanja), sa blagim stagger pojavljivanjem, da brzo nađem odgovor.

### Kontakt i podnožje
42. Kao Klijent, želim da Kontakt bude tamna sekcija sa formom na krem kartici sa mekom senkom, da forma bude istaknuta i lako čitljiva.
43. Kao Klijent, želim da polja forme, greške i poruke zadrže iste proverene boje i kontrast, da ih vidim i razumem bez napora.
44. Kao Klijent, želim da dugme „Pošalji” bude ista narandžasta pilula kao ostala glavna dugmad, da prepoznam glavnu radnju.
45. Kao Klijent, želim da se kvačica iscrta kad Upit zaista bude poslat, da potvrda bude jasna i prijatna.
46. Kao Klijent, želim da forma i dalje nikad ne prikaže lažno „Poslato”, i da mailto režim radi kao do sada, da mi animacija ne sakrije pravo stanje.
47. Kao Klijent, želim da email adresa u Kontaktu i podnožju i dalje bude link koji mogu da označim i kopiram.
48. Kao Klijent, želim tamno podnožje u istom stilu, da stranica ima jasan kraj.

### Dugmad, linkovi i ikonice
49. Kao Klijent, želim da glavna dugmad budu zaobljene narandžaste pilule sa strelicom ↗, da odmah vidim glavnu radnju.
50. Kao Klijent na računaru, želim da se dugme na hover-u blago podigne, senka omekša, a strelica pomeri dijagonalno, da dugme reaguje elegantno.
51. Kao Klijent, želim da preko glavnog narandžastog dugmeta svetlo pređe jednom na hover-u, da dugme deluje premium.
52. Kao Klijent koji koristi tastaturu, želim jasan okvir fokusa na svakom dugmetu i linku i u novom izgledu, da znam gde se nalazim.
53. Kao Klijent na telefonu, želim da dugmad i linkovi imaju najmanje 48 px za dodir, da ih lako pogodim.

### Tipografija i izgled
54. Kao Klijent, želim krupne, zbijene naslove (Space Grotesk) i čitljiv tekst sa većim proredom (DM Sans), da stranica deluje elegantno i lako se čita.
55. Kao Klijent na telefonu, želim da se veličina naslova prilagodi širini ekrana, da se reči ne lome niti izlaze van ekrana.
56. Kao Klijent, želim dovoljno praznog prostora između sekcija i elemenata, da stranica ne deluje natrpano.
57. Kao Klijent, želim da sav tekst na tamnim sekcijama ima dovoljan kontrast, da ga pročitam i na lošem ekranu ili na suncu.

### Stranica „nije pronađeno”
58. Kao Klijent koji je otvorio pogrešnu adresu, želim tamnu stranicu sa slojevima, krupnim naslovom i dugmetom-pilulom nazad na početnu, da i greška izgleda kao deo istog sajta.

### Pristupačnost i brzina
59. Kao Klijent koji u sistemu ima uključeno smanjeno kretanje, želim da nema parallaxa, nagiba, reveal ni stagger animacija i da sav sadržaj bude odmah vidljiv, da mi stranica ne smeta.
60. Kao Klijent kome JavaScript ne radi ili se sporo učitava, želim da sav sadržaj bude vidljiv, a ne sakriven iza animacija koje se nikad ne pokrenu.
61. Kao Klijent, želim da se sadržaj ne pomera dok se stranica učitava i dok animacije rade, da ne kliknem pogrešno.
62. Kao Klijent na slabijem telefonu, želim da skrolovanje bude glatko, bez seckanja, da sajt ne deluje sporo.
63. Kao Klijent na mobilnoj mreži, želim da animacije ne usporavaju učitavanje stranice, da brzo vidim sadržaj.
64. Kao korisnik čitača ekrana, želim da dekorativni elementi (slojevi, rombovi, strelice, linije, tačkasta mreža) budu skriveni od čitača, da čujem samo sadržaj.
65. Kao korisnik čitača ekrana, želim da oznake sekcija ne dupliraju naslove na zbunjujući način, da struktura naslova ostane jasna.
66. Kao vlasnik agencije, želim da SEO podaci, metapodaci, Open Graph slika, sitemap i JSON-LD ostanu isti, da redizajn ne pokvari ono što već radi.

## Implementation Decisions

- **Nova zavisnost: `motion`.** To je jedini izuzetak od pravila „bez novih zavisnosti”. Koristi se za reveal i stagger na skrol, parallax prvog ekrana, 3D nagib kartica, animaciju mobilnog menija, liniju aktivne stavke menija i vremensku liniju Načina rada. GSAP se ne koristi. Jednostavni efekti su u CSS-u: hover dugmadi i linkova, pomeranje strelica, pulsiranje „↓”, svetlosni prelaz na dugmetu i okretanje romba.
- **Klijentski delovi su mali omotači.** Sekcije ostaju serverske komponente. Animacije se dodaju kroz nekoliko malih klijentskih komponenti koje prihvataju decu koju renderuje server, kao što to već radi mobilni meni. Primeri:
  - omotač za reveal sekcije;
  - stagger grupa;
  - kartica sa nagibom;
  - parallax sloj;
  - posmatrač aktivne sekcije za zaglavlje.

  Ovi delovi se ne koriste za tekst, a sadržaj i dalje dolazi iz `content/`.
- **Progresivno poboljšanje.** Skriveno početno stanje animacija važi samo kad JS postavi oznaku na koren dokumenta, pa bez JS-a sav sadržaj ostaje vidljiv. Animira se samo `transform` i `opacity`, a `will-change` stoji samo dok animacija traje. Ništa ne menja raspored, pa nema pomeranja sadržaja.
- **Smanjeno kretanje.** Postojeće globalno gašenje prelaza i animacija ostaje. Motion komponente poštuju istu sistemsku postavku: bez parallaxa, nagiba i reveal animacija, a sadržaj je odmah u konačnom stanju.
- **Uređaji na dodir i uski ekrani.** 3D nagib radi samo kad uređaj ima pokazivač sa hover-om. Parallax radi samo od `lg` naviše.
- **Dizajn tokeni.** Boje ostaju iste (olive, olive-deep, accent, cream, error). Dodaju se tokeni za:
  - meke senke, u dve do tri jačine;
  - zaobljenje dugmeta-pilule;
  - površinu kartice na tamnoj pozadini i tanak svetli okvir;
  - tačkastu mrežu;
  - ugao dijagonalnog reza;
  - fluidne veličine naslova (`h1` do oko 7,5 rem, `h2` do oko 4 rem) sa zbijenim razmakom između slova;
  - zajedničke dužine i krive animacija, da sve animacije imaju isti „ritam”.

  Sve ostaje na jednom mestu, u globalnim stilovima.
- **Sadržaj.** Svaka sekcija dobija dva teksta: oznaku (postojeći kratki naziv sekcije, koji se koristi i u meniju) i naslov-frazu. Tip sadržaja se proširuje, pa provera tipova javlja ako tekst nedostaje u nekom jeziku. Kontakt zadržava postojeći naslov, a oznaka mu je „Kontakt” / „Contact”. Tekstovi:
  - Usluge: „Kako vam pomažemo?” / „How we help”;
  - Način rada: „Od razgovora do predaje.” / „From first call to handover.”;
  - O nama: „Mali tim, jasna odgovornost.” / „A small team, clear ownership.”;
  - Česta pitanja: „Pre nego što pišete.” / „Before you get in touch.”.
- **Struktura naslova.** Naslov-fraza je `h2` sekcije, na koji se odnosi `aria-labelledby`. Oznaka je običan tekst iznad njega, a ne naslov, a romb je dekorativan.
- **Zajednički omotač sekcije** (u komponenti stranice) dobija varijantu podloge (tamna ili krem), opcioni dijagonalni rez na donjoj ivici i tačkastu mrežu za tamne sekcije. Raspored podloga je fiksan i opisan na jednom mestu, uz ključeve sekcija.
- **Prvi ekran.**
  - Visina je `100svh`, sa razumnim maksimumom. Detalj slojeva ide do desne ivice, iza teksta.
  - Naslov se pojavljuje odmah po učitavanju, po redovima ili rečima, i ne čeka skrol. Tačka na kraju naslova je narandžasta i posebno označena u prikazu, a tekst naslova u sadržaju ostaje isti.
  - Svetlosni prelaz preko narandžastog sloja ide jednom posle naslova i ponovo kad prvi ekran ponovo uđe u vidno polje. Nema stalne petlje.
  - Donja traka prikazuje nazive tri Oblasti saradnje iz postojećeg sadržaja, sa rombovima. „↓ Usluge” se prikazuje samo od `md`.
  - Na mobilnom raspored ostaje kao sada: tekst, dugmad, pa traka slojeva.
- **Zaglavlje.**
  - Iznad prvog ekrana je providno. Posle skrolovanja prelazi u poluprovidnu `olive-deep` pozadinu sa zamućenjem i tankom donjom linijom.
  - Aktivna sekcija se određuje posmatranjem sekcija u vidnom polju, a narandžasta linija klizi između stavki.
  - Mobilni meni zadržava sve postojeće ponašanje (Escape, dodir van menija, gubitak fokusa, zatvaranje pri izboru i pri širenju ekrana) i dobija animaciju otvaranja i stagger stavki.
  - `scroll-padding-top` i dalje čuva naslov sekcije od prekrivanja.
- **Usluge.** Ceo sadržaj kartica ostaje. Kartica dobija krupan redni broj, tanke linije, okruglu strelicu ↗ uz „Zanima me ova usluga”, meku senku i nagib. Redni broj na kremu ostaje taman, uz narandžasti detalj (zbog kontrasta). Blok vrsta saradnje dobija novi stil kartice.
- **Način rada.** Sekcija je tamna, sa tačkastom mrežom. Koraci su kartice (svetlija površina i tanak okvir) sa nagibom. Narandžasta vremenska linija se iscrtava u skladu sa napretkom skrolovanja kroz sekciju: vodoravno na širokom ekranu, uspravno na uskom. Redni brojevi na tamnoj pozadini mogu biti narandžasti (kontrast 5,3:1 na `olive-deep`).
- **Kontakt.** Sekcija je tamna, a forma stoji na krem kartici sa mekom senkom, pa sve postojeće boje polja i grešaka ostaju. Logika forme, Server Action, zaštita od spama i mailto režim se ne menjaju. Kvačica se iscrtava samo u stanju „poslato”.
- **Dugmad.** Zajednički stil pilule sa strelicom ↗:
  - glavna varijanta je narandžasta, a sporedna ima tanak okvir;
  - na hover-u se dugme podigne, senka omekša, a strelica se pomeri dijagonalno;
  - preko glavne varijante svetlo pređe jednom;
  - visina je najmanje 48 px, a vidljiv okvir fokusa ostaje.
- **Ikonice.** Samo sopstveni SVG (↗, ↓, romb, kvačica), skriveni od čitača ekrana. Nema biblioteke ikonica ni novih ikonica za usluge ili korake.
- **Stranica „nije pronađeno”** dobija taman izgled sa slojevima, krupnim naslovom i dugmetom-pilulom nazad na početnu, bez animacija na skrol.
- **Ne menja se:** rute, lokalizovana sidra, SR/EN prekidač i njegovo čuvanje hash-a, metapodaci, Open Graph slika, sitemap, robots, JSON-LD, modul „pošalji Upit” i preizbor oblasti iz adrese.

## Testing Decisions

- **Nema novih automatskih testova** (dogovoreno 2026-12-20). Promene su vizuelne, a unit testovi animacija bi proveravali detalje implementacije, a ne ono što Klijent vidi.
- **Postojeći testovi moraju da prolaze bez izmena:** testovi modula „pošalji Upit” i preizbora Oblasti saradnje iz adrese (`node --test`, `npm test`). To potvrđuje da redizajn nije dirao ponašanje forme.
- **Dobar test proverava spoljno ponašanje.** Zato se izgled i animacije proveravaju ručno u Chrome-u, po fiksnoj listi, kao u završnoj proveri prve verzije (prior art: izveštaj završne provere u `docs/`):
  1. lint i build bez grešaka i upozorenja;
  2. snimci ekrana na 375, 768 i 1440 px, za SR i EN (svaka sekcija, otvoren mobilni meni, stranica 404);
  3. uz emulirano smanjeno kretanje: nema parallaxa, nagiba ni reveal animacija, a sav sadržaj je odmah vidljiv;
  4. sa isključenim JavaScript-om: sav sadržaj je vidljiv, a forma i linkovi rade kao do sada;
  5. aktivna stavka menija prati sekciju pri skrolovanju i pri skoku preko sidra, a SR/EN prekidač čuva sekciju;
  6. bez pomeranja rasporeda (CLS ≈ 0) i bez seckanja pri skrolovanju (performance snimak u DevTools-u);
  7. dodatni klijentski JS od Motion-a je ispod oko 35 kB gzip;
  8. kontrast teksta na novim tamnim sekcijama i na karticama je najmanje 4,5:1 za tekst i 3:1 za okvire i krupan tekst;
  9. tastatura: fokus je vidljiv na svim dugmadima i linkovima, a mobilni meni radi sa Escape-om i Tab-om;
  10. forma: tok „Zanima me ova usluga” → izabrana oblast i dalje radi; mailto režim i stanje „poslato” sa kvačicom.
- Rezultati provere se upisuju u izveštaj u `docs/`, kao kod prve verzije.

## Out of Scope

- Interaktivna demonstracija i sekcija „Primer rada” (ADR 0001).
- Svetlozeleni akcent iz referenci.
- Novi fontovi i biblioteka ikonica.
- GSAP i druge biblioteke za animacije osim Motion-a.
- Efekti koji prate miša preko celog ekrana, stalne animacije u petlji, kursor po meri i video pozadine.
- Promena sadržaja osim novih oznaka i naslova sekcija.
- Posebne stranice usluga, blog i nove rute.
- Promene logike kontakt forme, slanja preko Resend-a i zaštite od spama.
- Objavljivanje (GitHub, Vercel, DNS) i prvi commit. Oni i dalje čekaju vlasnika.

## Further Notes

- „Mali tim, jasna odgovornost.” je tvrdnja o firmi koju je vlasnik potvrdio 2026-12-20.
- Otvoreno od ranije (tiketi 08/09): bez JS-a, ispod `md`, panel mobilnog menija je skriven. Redizajn to ne rešava. Ako se rešava, to je poseban tiket (npr. `<noscript>` stil).
- Next.js 16.5.3 ima izmene u odnosu na ranije verzije. Pre pisanja klijentskih komponenti i stilova treba pročitati odgovarajući vodič u `node_modules/next/dist/docs/` (AGENTS.md).
