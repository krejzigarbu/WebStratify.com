---
title: Prva verzija sajta WebStratify
labels: [ready-for-agent]
datum: 2026-12-19
izvori: webstratify-brief/PROMPT.md, docs/odluke.md, docs/adr/0001, docs/adr/0002, GLOSSARY.md
---

# Prva verzija sajta WebStratify

## Problem Statement

Agencija WebStratify nema sajt. **Klijent** (vlasnik male ili srednje uslužne firme) koji traži pomoć oko marketinga, sajta, SEO-a ili automatizacije nema gde da u nekoliko sekundi vidi šta agencija radi niti kako da joj se obrati. U projektu je trenutno samo početni demo sadržaj Next.js-a: podrazumevani fontovi, naslov „Create Next App” i `lang="en"`.

## Solution

Jednostrani prezentacioni sajt na srpskom (`/`) i engleskom (`/en`), u vizuelnom identitetu sa LinkedIn banera. Sajt za pet sekundi kaže šta agencija nudi (tri **Oblasti saradnje**) i vodi **Klijenta** do kontakt forme, kojom šalje **Upit**. Upit se šalje direktno na info@webstratify.com preko Resend-a. Dok slanje nije podešeno, forma to otvoreno kaže i nudi slanje iz mejl aplikacije. Nikad se ne prikazuje lažna potvrda.

## User Stories

### Prvi utisak i navigacija
1. Kao Klijent, želim da u prvih pet sekundi vidim slogan „Od pretrage do odgovora.” i kratak uvod, da bih razumeo čime se agencija bavi.
2. Kao Klijent, želim dugme „Pošaljite upit” na prvom ekranu, da bih odmah stigao do kontakta.
3. Kao Klijent, želim dugme „Pogledajte usluge”, da bih prvo video šta agencija nudi.
4. Kao Klijent, želim da klik na logo vrati na vrh stranice, da bih se lako orijentisao.
5. Kao Klijent, želim meni sa stavkama Usluge, Način rada, O nama i Kontakt, da bih skočio na deo koji me zanima.
6. Kao Klijent na telefonu, želim meni koji se otvara i zatvara dodirom, da bih navigirao na malom ekranu.
7. Kao Klijent koji koristi tastaturu, želim da mobilni meni zatvorim tasterom Escape i da fokus ostane predvidiv, da bih sajt koristio bez miša.
8. Kao Klijent, želim da zaglavlje ne prekrije naslov sekcije na koju sam skočio, da bih odmah video gde sam.
9. Kao Klijent, želim da se prvi ekran na telefonu pravilno preslaže (tekst, dugmad, detalj slojeva), da bi bio čitljiv i na uskom ekranu.

### Jezici
10. Kao Klijent iz inostranstva, želim potpunu englesku verziju na `/en`, da bih razumeo ponudu.
11. Kao Klijent, želim SR/EN prekidač koji me vraća na istu sekciju na drugom jeziku (npr. `#usluge` ↔ `#services`), da ne bih morao ponovo da tražim gde sam bio.
12. Kao Klijent, želim prirodan engleski tekst umesto doslovnog prevoda, da bi agencija delovala profesionalno.
13. Kao Klijent, želim da poruke o greškama u formi budu na jeziku stranice, da bih razumeo šta treba da ispravim.
14. Kao korisnik čitača ekrana, želim da `<html lang>` bude tačan već u serverskom HTML-u, da bi se tekst pravilno izgovarao.

### Usluge
15. Kao Klijent, želim da vidim tačno tri numerisane Oblasti saradnje (Digitalni marketing, Sajtovi i SEO, AI automatizacija), da bih brzo našao šta mi treba.
16. Kao Klijent, želim da za svaku oblast vidim problem koji rešava, konkretne isporuke i jednu rečenicu primera, da bih procenio da li se odnosi na mene.
17. Kao Klijent, želim link „Zanima me ova usluga” koji me odvodi do forme sa već izabranom oblašću, da ne bih morao ponovo da biram.
18. Kao Klijent, želim da saznam da je moguća i **Jednokratna izrada** i **Mesečno održavanje**, da bih znao kakve vrste saradnje postoje.
19. Kao Klijent, želim da ne vidim nerealna obećanja (pozicija na Google-u, rast prodaje), da bih imao poverenja u agenciju.

### Način rada, o nama, česta pitanja
20. Kao Klijent, želim da vidim četiri koraka saradnje (razgovor i dogovor o obimu, izrada, testiranje, predaja i podrška), da bih znao šta me čeka.
21. Kao Klijent, želim kratko predstavljanje agencije i njen fokus (Srbija, region, međunarodni klijenti), bez izmišljenih podataka, da bih znao s kim radim.
22. Kao Klijent, želim odgovor na pitanje od čega zavise cena i rok, opisno, da bih znao kako se formira ponuda.
23. Kao Klijent, želim da saznam da li se postojeći sajt može unaprediti, da ne bih mislio da moram da počnem od nule.
24. Kao Klijent, želim da saznam šta obuhvata Mesečno održavanje, da bih procenio da li mi treba.
25. Kao Klijent, želim da saznam da li automatizacija traži promenu alata koje već koristim, da bih procenio koliko je velika promena.

### Kontakt forma i Upit
26. Kao Klijent, želim formu sa vidljivim oznakama polja (ime, email, oblast, poruka), da bih znao šta da upišem.
27. Kao Klijent, želim da u listi oblasti postoji i „Potrebna mi je preporuka”, da bih mogao da pošaljem Upit i kad ne znam šta mi treba.
28. Kao Klijent, želim jasne poruke o greškama uz polje koje nije ispravno, da bih ga brzo ispravio.
29. Kao Klijent, želim da potvrdu „Poslato” vidim tek kad je Upit zaista prihvaćen za slanje, da bih bio siguran da je stigao.
30. Kao Klijent, želim jasnu poruku i mogućnost da pokušam ponovo ako slanje ne uspe, da moj Upit ne bi propao.
31. Kao Klijent, kad direktno slanje nije podešeno, želim da mi forma to kaže i ponudi „Otvori mejl aplikaciju” sa već popunjenim mejlom, da bih ipak poslao Upit.
32. Kao Klijent, želim da kopiram tekst svoje poruke, da bih ga poslao na drugi način ako mejl aplikacija ne radi.
33. Kao Klijent, želim da adresa info@webstratify.com uvek bude vidljiva, klikabilna i lako se kopira, da bih mogao da pišem i bez forme.
34. Kao Klijent, želim da dvostruki klik na „Pošalji” ne pošalje dva Upita, da agencija ne bi dobila duplikate.
35. Kao agencija, želim da Upit stigne na info@webstratify.com sa Reply-To adresom Klijenta, da bih odgovorio jednim klikom.
36. Kao agencija, želim da forma odbije botove (skriveno polje, slanje brže od 3 s), da sanduče ne bi bilo puno spama.
37. Kao agencija, želim da se sadržaj Upita ne upisuje u logove i da API ključ ne bude u klijentskom kodu, da bi podaci Klijenata i tajne ostali zaštićeni.
38. Kao agencija, želim da u mejlu sa Upitom piše izabrana Oblast saradnje i jezik stranice, da bih znao kako da odgovorim.

### Identitet, pristupačnost, pretraga
39. Kao Klijent, želim da sajt izgleda kao LinkedIn identitet agencije (maslinaste boje, narandžasti akcenti, presavijeni slojevi), da bih prepoznao brend.
40. Kao Klijent sa slabijim vidom, želim dovoljan kontrast, posebno taman tekst na narandžastom dugmetu, da bih sve pročitao.
41. Kao Klijent osetljiv na pokret, želim da animacije poštuju prefers-reduced-motion, da mi sajt ne bi smetao.
42. Kao Klijent na sporoj vezi, želim da se fontovi učitavaju lokalno i da je klijentskog JavaScript-a malo, da bi sajt bio brz.
43. Kao Klijent koji traži agenciju na Google-u, želim da svaka jezička verzija ima svoj naslov i opis u rezultatima pretrage, da bih prepoznao relevantan sajt.
44. Kao Klijent koji deli link, želim lepu sliku za pregled (Open Graph), da bi link izgledao uredno.
45. Kao agencija, želim sitemap, robots, canonical, hreflang i Organization JSON-LD sa poznatim podacima, da bi pretraživači pravilno indeksirali obe verzije.
46. Kao vlasnik agencije, želim tekstove izdvojene po jeziku na jednom mestu, da bih ih sam menjao bez diranja komponenti.
47. Kao vlasnik agencije, želim boje, fontove i razmake definisane na jednom mestu, da bih ih lako podesio.
48. Kao vlasnik agencije, želim da struktura dozvoli kasnije posebne stranice usluga (npr. `/usluge/sajtovi-i-seo`), da sajt može da raste.

## Implementation Decisions

- **Stack bez novih zavisnosti:** Next.js 16.5.3 (App Router), React 19, Tailwind v4, TypeScript, npm. Pre pisanja koda pročitati odgovarajuće vodiče u Next.js dokumentaciji koja dolazi sa instaliranim paketom, jer ova verzija ima izmene koje ruše stari kod (AGENTS.md).
- **Jezici (ADR 0002):** svaki jezik je posebna grupa ruta sa svojim root layoutom, srpski na `/`, engleski na `/en`. Nema middleware-a ni i18n biblioteke. Prelaz SR↔EN ponovo učitava stranicu.
- **Sadržaj:** jedan modul sa tekstovima po jeziku (sr, en) istog oblika. Oblik je jedan TypeScript tip, pa kompajler javlja ako jednom jeziku nešto nedostaje. Modul sadrži i lokalizovane id-jeve sekcija. Komponente su zajedničke i dobijaju sadržaj kao parametar.
- **Mapiranje sidara:** sekcije imaju stabilan interni ključ (npr. services, process, about, faq, contact) i lokalizovan id po jeziku. Prekidač jezika čita trenutni hash i prevodi ga preko tog ključa.
- **Podaci o firmi na jednom mestu:** ime, domen (https://webstratify.com), javni email (info@webstratify.com). Koriste ih podnožje, kontakt, JSON-LD i mailto.
- **Dizajn tokeni:** boje #343F24, #202619, #FF653C, #FAF7EF, fontovi i razmaci definisani jednom kroz Tailwind v4 theme. Fontovi su lokalni (Space Grotesk Bold za naslove, DM Sans za tekst) preko `next/font/local`, licence se čuvaju. Google fontovi Geist se uklanjaju.
- **Resursi:** logotipi, znakovi, favicon i layers.png se kopiraju iz brief foldera u javne resurse projekta. Ceo brief folder se ne objavljuje.
- **Sekcije:** zaglavlje, prvi ekran, usluge, način rada, o nama, česta pitanja, kontakt, podnožje. Nema demonstracije ni sekcije „Primer rada”, a ni dugmeta „Isprobajte automatizaciju” (ADR 0001).
- **Klijentski JavaScript** samo za interaktivne delove: mobilni meni, prekidač jezika (hash), kontakt formu, kopiranje i preizbor oblasti iz linka „Zanima me ova usluga”. Preizbor oblasti ide preko URL parametra ili hash-a koji forma čita.
- **Modul „pošalji Upit” (serverski, duboki modul):** jedna funkcija prima podatke forme i okruženje, a vraća jedan od ishoda:
  - `poslato`: Resend je prihvatio zahtev
  - `nevalidno`: greške po poljima, sa ključevima poruka koje UI lokalizuje
  - `spam`: popunjeno skriveno polje ili slanje brže od 3 s. Spolja izgleda kao uspeh, da bot ne bi dobio signal, ali se ništa ne šalje.
  - `nije_podeseno`: nema API ključa, UI prelazi u mailto režim
  - `greska`: Resend je odbio zahtev ili mreža nije uspela, UI nudi ponovni pokušaj i mailto

  Zavisnosti (fetch, ključ, pošiljalac, primalac, trenutno vreme) ubacuju se spolja, kako bi se funkcija testirala bez mreže. Forma je poziva preko Server Action-a.
- **Resend:** direktan HTTP poziv ka Resend API-ju, bez SDK-a. Primalac je info@webstratify.com, pošiljalac npr. forma@webstratify.com (domen verifikovan na poddomenu, npr. send.webstratify.com). Reply-To je email Klijenta. Klijent ne dobija automatski potvrdni mejl. API ključ je samo u serverskoj promenljivoj okruženja.
- **Zaštita:** skriveno polje (honeypot), vreme učitavanja forme koje se šalje uz Upit (odbijanje ispod 3 s), dugme onemogućeno dok slanje traje. Bez reCAPTCHA. Turnstile se uvodi tek ako spam postane problem.
- **Logovanje:** sadržaj Upita (ime, email, poruka) ne ide u logove. Dozvoljeno je samo logovanje ishoda i Resend statusa.
- **Mailto režim:** pravilno kodiran `mailto:` sa naslovom i telom (ime, oblast, poruka) i dugme „Otvori mejl aplikaciju”, uz objašnjenje da Klijent šalje iz svoje aplikacije i dugme za kopiranje teksta.
- **SEO:** po jeziku title, meta opis, canonical, hreflang (sr, en, x-default), Open Graph, `lang`. Sitemap i robots preko Next.js konvencija. Organization JSON-LD samo sa imenom, domenom, emailom i logom. OG slika se pravi od znaka i pozadine slojeva.
- **Bez spoljnih servisa** osim Resend-a: nema analitike, kolačića, chat widgeta ni linkova ka nedostavljenim društvenim profilima.
- **Buduće stranice usluga:** sadržaj usluga ima stabilan slug po oblasti, da bi se kasnije mogle dodati stranice poput `/usluge/sajtovi-i-seo`. Same stranice se sada ne prave.

## Testing Decisions

- **Dobar test** proverava spoljno ponašanje kroz javni interfejs modula (ulaz → ishod), a ne unutrašnje detalje. Ne proverava kako je funkcija napisana, nego šta Klijent i agencija dobiju.
- **Jedina tačka testiranja:** modul „pošalji Upit”. Testira se ugrađenim Node test runnerom (`node --test`; Node 26 izvršava TypeScript bez dodatnih paketa), sa lažnim fetch-om i zadatim vremenom. Test skripta se dodaje u package.json, bez novih zavisnosti. Slučajevi:
  - ispravan Upit + Resend vrati uspeh → `poslato`, a zahtev ka Resend-u ima tačnog primaoca, Reply-To i oblast
  - prazna ili neispravna polja (ime, email, oblast, poruka) → `nevalidno` sa greškom po polju
  - popunjeno skriveno polje → `spam`, fetch nije pozvan
  - slanje brže od 3 s → `spam`, fetch nije pozvan
  - nema API ključa → `nije_podeseno`, fetch nije pozvan
  - Resend vrati grešku ili fetch baci izuzetak → `greska`, nikad `poslato`
  - sadržaj Upita se ne pojavljuje u logovima (provera preko presretnutog logera)
- **Ostale provere** (nisu automatski testovi): `npm run lint`, `npm run build` (uključuje proveru tipova i to da sr i en imaju isti oblik sadržaja), ručna provera tastaturom i snimci ekrana kroz Chrome na 375, 768 i 1440 px u folderu `screenshots/`, koji se dodaje u `.gitignore`. Tokom provere se ne šalju stvarni mejlovi.
- **Prior art:** u projektu još nema testova. Ovo je prvi.

## Out of Scope

- Interaktivna demonstracija automatizacije, sekcija „Primer rada” i dugme „Isprobajte automatizaciju” (ADR 0001).
- Posebne stranice usluga. Sada se samo priprema struktura.
- Cene, konkretni rokovi u brojevima, reference, zaposleni, recenzije, statistika, adresa, telefoni.
- Automatski potvrdni mejl Klijentu, reCAPTCHA i Turnstile.
- Analitika, kolačići, chat widget, linkovi ka društvenim mrežama.
- Objavljivanje: GitHub repozitorijum, Vercel, Resend nalog, DNS zapisi u Hostingeru. To se radi na kraju, po spisku koraka.
- Promena verzija ili dodavanje novih zavisnosti.

## Further Notes

- `docs/odluke.md` ima prednost nad `webstratify-brief/PROMPT.md` gde se razlikuju.
- Izrada čeka izričitu komandu vlasnika. Prvi git commit čeka da vlasnik podesi svoje git ime i email.
- Na kraju izrade izveštaj navodi koji režim forme radi (direktno slanje ili mailto) i šta nedostaje za direktno slanje (Resend ključ, verifikovan domen, promenljive okruženja na Vercel-u).
- Kad projekat dobije GitHub repozitorijum, ova specifikacija se može preneti u issue sa oznakom `ready-for-agent`.
