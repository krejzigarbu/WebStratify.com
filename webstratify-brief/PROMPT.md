# WebStratify • Prva verzija sajta u postojećem Next.js projektu

Preuzmi ulogu iskusnog Next.js developera, dizajnera i urednika teksta. Izgradi funkcionalan, responzivan sajt za WebStratify. Radi u ovom projektu. Prvo pregledaj strukturu, package.json, lockfile, konvencije za rute i stilove, lokalna uputstva i postojeće izmene. Pregledaj i materijale u ovom folderu. Navedi plan u najviše pet tačaka, a zatim odmah implementiraj i proveri rezultat. Komuniciraj sa mnom na srpskom.

Zadrži instaliranu verziju Next.js, postojeći ruter i upravljač paketima. Koristi TypeScript i Tailwind ako su već podešeni. U suprotnom prati postojeći projekat i po potrebi koristi CSS Modules. Zameni početni demo sadržaj frameworka. Sačuvaj moj rad i postojeće funkcionalnosti. Ne pokreći create-next-app, ne uvodi WordPress i ne menjaj zavisnosti bez potrebe. Radi lokalno, bez objavljivanja sajta, menjanja DNS-a ili slanja stvarnih poruka tokom testiranja.

## Kome je sajt namenjen

WebStratify je agencija iz Srbije za digitalni marketing, izradu i održavanje sajtova, SEO i AI automatizaciju. Domen je https://webstratify.com, a javni kontakt info@webstratify.com. Piši za vlasnike malih i srednjih firmi koji žele da ih kupci pronađu i da njihov tim odgovori na svaki upit. Prvi primer je salon, ali agencija radi i sa drugim uslužnim firmama.

Posetilac u prvih pet sekundi treba da razume šta nudimo i kako da nas kontaktira. Primarni cilj je kvalitetan upit za saradnju. Drugi cilj je da posetilac sam isproba primer automatizacije. Glavni slogan je „Od pretrage do odgovora.” Na engleskom „From search to reply.”

## Identitet i dizajn

- Pregledaj reference-linkedin.jpg za vizuelni pravac. Taj baner sadrži slova, zato kao pozadinu koristi brand/layers.png bez teksta. Kopiraj potrebne resurse na odgovarajuća mesta u projektu. Ne objavljuj ceo folder sa ovim uputstvima.
- Na tamnoj podlozi koristi brand/logo-on-dark.svg, na svetloj brand/logo-on-light.svg. Ne menjaj proporcije, boje ili oblik logotipa. Samostalni znakovi su mark-on-dark.svg i mark-on-light.svg. Koristi brand/favicon.svg umesto podrazumevane ikonice.
- Boje su tamna maslinastozelena #343F24, duboka maslinasta #202619, narandžasta #FF653C i krem #FAF7EF. Narandžasta služi za glavno dugme, male detalje i akcente. Na narandžastom dugmetu koristi taman tekst. Proveri kontrast.
- Lokalni fontovi u brand/fonts su Space Grotesk Bold za naslove i DM Sans za ostalo. Sačuvaj priložene licence. Definiši boje, fontove i razmake na jednom mestu.
- Prvi ekran neka izgleda kao nastavak vizuelnog identiteta sa LinkedIna. Na širokom ekranu postavi naslov i dugmad levo na mirnom, tamnom delu. Desno koristi krupan detalj presavijenih slojeva iz pozadine. Drži tekst dalje od narandžastih ivica. Ispod prvog ekrana pređi na krem pozadinu. Na telefonu prilagodi kadar i redosled sadržaja.
- Koristi jaku tipografsku hijerarhiju, dovoljno praznog prostora i ritam koji se menja po sekcijama. Motiv slojeva iz znaka možeš ponoviti u razdelnicima. Izbegni gomilu identičnih kartica, generičke slike robota, neonske gradijente, beskonačne animacije i lažne brojače. Animacije neka budu kratke i podržavaju prefers-reduced-motion.

## Jezici i struktura

Napravi zaokruženu početnu stranicu na srpskom, latinicom i ekavicom, na / i potpunu englesku verziju na /en. Ako projekat već ima lokalizaciju, poštuj njen raspored. Deli komponente i izdvoji tekstove po jezicima. SR / EN treba da sačuva aktivnu sekciju kad je to moguće. Prevedi i meni, demonstraciju, validacije, naslov stranice i meta opis. Izbegni doslovan prevod kad zvuči neprirodno.

### 1. Zaglavlje i uvod

Logo vodi na vrh stranice. Navigacija vodi na Usluge, Primer rada, O nama i Kontakt. Na telefonu napravi pristupačan meni koji se može zatvoriti tastaturom. Ako zaglavlje ostaje na vrhu, spreči da sakrije naslov odredišne sekcije.

Koristi ove početne tekstove:

- H1 „Od pretrage do odgovora.”
- Uvod „Pravimo sajtove, vodimo društvene mreže i automatizujemo obradu upita. Pomažemo kupcima da vas pronađu, a vašem timu da zna kome još treba odgovoriti.”
- Primarno dugme „Pošaljite upit” vodi do kontakta.
- Sekundarno dugme „Isprobajte automatizaciju” vodi do interaktivnog primera.

### 2. Usluge

Prikaži tri numerisane celine. U svakoj navedi problem, konkretne isporuke i jedan primer. Dodaj link „Zanima me ova usluga” koji bira odgovarajuću oblast u kontakt formi.

1. Digitalni marketing. Strategija, Instagram i Facebook, plan objava, kratki video i praćenje upita iz sadržaja.
2. Sajtovi i SEO. Izrada prezentacionih sajtova, održavanje, brzina, tehnički i lokalni SEO, stranice usluga i praćenje rezultata pretrage.
3. AI automatizacija. Obrasci, povezivanje sa CRM-om, obaveštenja, podsetnici, chatbotovi i AI nacrti odgovora koje proverava zaposleni.

Objasni da je moguće ugovoriti jednokratnu izradu i mesečno održavanje. Izostavi javni cenovnik i obećanja o poziciji na Google-u ili rastu prodaje.

### 3. Interaktivni primer rada

Naslov „Šta se desi kada kupac pita za termin?” Prikaži oznaku „Demonstracija · izmišljeni podaci”. Koristi primer fiktivnog salona Studio Primer. Posetilac bira uslugu i dan, pa klikne „Pokreni primer”. Ne traži kontakt podatke.

U pristupačnom prikazu korak po korak pokaži kako sistem prima upit, beleži ga u tabeli, prikazuje potvrdu prijema mušteriji, obaveštava salon i priprema nacrt odgovora. U svakoj fazi prikaži stvarni primer teksta sa izabranom uslugom i danom. Primer upita je „Da li imate slobodan termin za feniranje u petak?” Završni status neka bude „Čeka potvrdu salona”. Objasni da osoblje proverava raspored. Omogući ponavljanje.

Demonstracija radi lokalno, bez stvarnog slanja, rezervacije ili AI API poziva. Nacrt označi kao unapred pripremljen primer. Odvoji je od pravog kontakta sa agencijom. Ne predstavljaj je kao klijentski projekat ili studiju ostvarenih rezultata.

### 4. Način rada, o nama i česta pitanja

Objasni četiri koraka saradnje, od razgovora i dogovora o obimu, preko izrade i testiranja, do predaje i podrške. Ukratko predstavi WebStratify i naš fokus na Srbiju, region i međunarodne klijente. Ne izmišljaj zaposlene, reference, priznanja, recenzije, statistiku, sertifikate, adresu ili telefone.

U odeljku čestih pitanja odgovori od čega zavise cena i rok, da li se može unaprediti postojeći sajt, šta obuhvata održavanje i da li automatizacija zahteva promenu postojećih alata. Odgovori kratko i konkretno.

### 5. Kontakt i podnožje

Naslov „Šta biste želeli da unapredite?” Polja su ime, email, usluga i poruka. Usluge uključuju i opciju „Potrebna mi je preporuka”. Koristi vidljive oznake polja, proveru unosa i jasne poruke o greškama. Uvek prikaži info@webstratify.com kao klikabilnu adresu, uz mogućnost kopiranja.

Ako projekat već ima podešen servis za slanje, poveži ga na serverskoj strani uz proveru unosa i zaštitu od ponovljenog slanja. Prikaži uspeh tek kada servis prihvati zahtev. Ne izlaži tajne u klijentskom kodu ili izveštaju. Ne beleži sadržaj upita u logove.

Ako slanje nije podešeno, neka forma pripremi pravilno kodiran mailto link za info@webstratify.com. Tada dugme mora glasiti „Otvori mejl aplikaciju”. Objasni da korisnik šalje poruku iz svoje aplikacije. Ponudi kopiranje teksta poruke. Nemoj prikazati lažnu potvrdu o slanju. U završnom izveštaju navedi koji režim radi i šta nedostaje za direktno slanje.

Podnožje sadrži logotip, navigaciju, kontakt i godinu. Izostavi linkove do nedostavljenih društvenih profila. U ovoj verziji nemoj dodavati analitiku, marketinške kolačiće, chat widget ili druge spoljne servise.

## Tehnička provera i predaja

- Organizuj kod u jasne komponente i izdvoji kontakt, domen i sadržaj za jednostavne izmene. Koristi funkcije koje podržava instalirana verzija Next.js. Svedi klijentski JavaScript na interaktivne delove.
- Po jeziku pripremi jedinstven title i meta opis, canonical, hreflang, Open Graph i odgovarajući lang. Dodaj sitemap, robots i Organization JSON-LD samo sa poznatim podacima. Napravi deljivu OG sliku od postojećeg znaka i pozadine.
- Proveri navigaciju, oba jezika, mobilni meni, sva dugmad, izbor usluge, reset demonstracije, kontakt i ponašanje pri grešci. Testiraj i tastaturom. Ako je pregled u browseru dostupan, pregledaj širine 375, 768 i 1440 px, popravi prelivanja i sačuvaj lokalne snimke ekrana.
- Pokreni postojeće komande za lint, proveru tipova, testove i produkcioni build tamo gde su dostupne. Ispravi greške koje si uveo. Ne prijavljuj provere koje nisi izvršio.
- Na kraju napiši šta si napravio, koje fajlove samostalno menjam za sadržaj i boje, kako da pokrenem projekat, gde da ga otvorim i koje korake treba završiti pre objavljivanja. Ako postoji prepreka oko spoljne usluge, dovrši ostale delove.
