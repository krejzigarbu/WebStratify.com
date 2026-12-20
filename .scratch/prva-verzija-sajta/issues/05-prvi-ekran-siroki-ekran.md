# 05: Prvi ekran na širokom ekranu

**What to build:** Klijent u prvih pet sekundi vidi slogan „Od pretrage do odgovora.” (EN: „From search to reply.”), kratak uvod i dva dugmeta: „Pošaljite upit” (vodi na kontakt) i „Pogledajte usluge” (vodi na usluge). Na širokom ekranu naslov i dugmad stoje levo na mirnom tamnom delu, a desno je krupan detalj presavijenih slojeva iz layers.png, kao nastavak LinkedIn identiteta. Tekst je dalje od narandžastih ivica. Glavno dugme je narandžasto sa tamnim tekstom. Ispod prvog ekrana stranica prelazi na krem pozadinu.

**Blocked by:** 04 (Engleska stranica na `/en`)

**Status:** done (čeka commit)

- [x] Slogan, uvod i oba dugmeta prikazani su na oba jezika
- [x] Dugmad vode na lokalizovana sidra kontakta i usluga
- [x] Na 1440 px tekst je levo, a detalj slojeva desno
- [x] Glavno dugme: narandžasta pozadina, taman tekst, kontrast najmanje 4.5:1
- [x] Slika slojeva je optimizovana i ne usporava prvi prikaz
- [x] `npm run build` prolazi

Urađeno: komponenta `components/PrviEkran.tsx`; tekstovi dugmadi su `prviEkran.dugmeUpit` / `dugmeUsluge` u `Sadrzaj` (sr i en). Dugmad vode na `#${sekcije.contact.id}` i `#${sekcije.services.id}` (`#kontakt`/`#usluge`, `#contact`/`#services`). Kontrast: narandžasta `#ff653c` i tekst `#202619` daju 5,31:1.

Slika: `public/brand/layers-detalj.png` je isečak desnog dela `layers.png` (x 1380–2172, 792×724), napravljen preko `sharp`-a. Ceo kadar je traka 3:1, pa bi se bez isečka detalj razvukao skoro trostruko. Original ostaje za OG sliku (tiket 22). Slika ide kroz `next/image` sa `fill`, `sizes`, `loading="eager"` i blur placeholderom. Ne koristi se `preload`, jer je LCP element naslov, a ne slika. Isporučuje se kao WebP od oko 15 KB, a original PNG ima 1,3 MB. Slika ima `alt=""` i `aria-hidden`, a sa leve strane je maskom stopljena u tamnu pozadinu.

Detalj se prikazuje tek od 1024 px (`lg`): na 768 px tekst je prelazio preko narandžaste trake. Raspored za tablet i telefon ostaje za tiket 06. Na užem ekranu slika je sakrivena, ali je browser ipak preuzima (eager): to je oko 15 KB. Tiket 06 je ionako prikazuje i tamo.

Provereno snimcima (`screenshots/05-*.png`, folder je dodat u `.gitignore`) na 1440 sr/en, 768 i 375. Napomena: headless Chrome ne renderuje prozor uži od oko 500 px, pa je snimak na 375 px pravljen kroz iframe.

Posle pregleda:
- Promenljiva je preimenovana u `detaljSlojeva`.
- Deo sa slikom je ograničen na 792 px (`max-w-198`), da se na širokim monitorima ne razvlači.
- Na ekranima sa DPR 2 slika je i dalje oko 1,8 puta uvećana, jer izvor u tom delu nema više piksela. Za oštriji detalj potrebna je veća izvorna slika.
- Isečak se ponovo pravi ovako: `node -e "require('sharp')('public/brand/layers.png').extract({left:1380,top:0,width:792,height:724}).png({compressionLevel:9}).toFile('public/brand/layers-detalj.png')"`. `sharp` je zavisnost Next.js-a, nije dodat u `package.json`.
- Dodatni snimci na 1024, 1280 i 1920 px. Na 1024 px kraj uvodnog pasusa prelazi preko izbledelog zelenog sloja, a do narandžaste trake ostaje oko 150 px.

Za tiket 06:
- Slika je sada `absolute … hidden lg:block`. Za redosled „tekst, dugmad, detalj” treba je vratiti u tok stranice.
- Sakrivena slika sa `loading="eager"` preuzima se i na telefonu.
- Klase dva dugmeta izdvojiti kad se dugme pojavi i van prvog ekrana.
