import type { Sadrzaj } from "./tip";

// Srpski tekstovi sajta. Menjajte tekst između navodnika;
// id-jevi su sidra u URL-u (npr. /#usluge).
export const sr = {
  jezik: "sr",
  nazivJezika: { oznaka: "SR", naziv: "Srpski" },
  metapodaci: {
    naslov: "WebStratify · Sajtovi, digitalni marketing i AI automatizacija",
    opis:
      "Pravimo sajtove, vodimo društvene mreže i automatizujemo obradu upita, da vas kupci pronađu, a vaš tim zna kome još treba odgovoriti.",
    opisSlike: "Znak WebStratify na tamnoj maslinastoj pozadini sa presavijenim slojevima i narandžastom linijom.",
  },
  prviEkran: {
    naslov: "Od pretrage do odgovora.",
    uvod:
      "Pravimo sajtove, vodimo društvene mreže i automatizujemo obradu upita. Pomažemo kupcima da vas pronađu, a vašem timu da zna kome još treba odgovoriti.",
    dugmeUpit: "Pošaljite upit",
    dugmeUsluge: "Pogledajte usluge",
  },
  sekcije: {
    services: { id: "usluge", oznaka: "Usluge", naslov: "Kako vam pomažemo?" },
    process: { id: "nacin-rada", oznaka: "Način rada", naslov: "Od razgovora do predaje." },
    about: { id: "o-nama", oznaka: "O nama", naslov: "Mali tim, jasna odgovornost." },
    faq: { id: "cesta-pitanja", oznaka: "Česta pitanja", naslov: "Pre nego što pišete." },
    contact: { id: "kontakt", oznaka: "Kontakt", naslov: "Šta biste želeli da unapredite?" },
  },
  usluge: {
    uvod:
      "Radimo u tri oblasti. Možete izabrati jednu ili ih kombinovati, zavisno od toga gde vam je najviše potrebna pomoć.",
    oznake: { problem: "Problem", isporuke: "Šta dobijate" },
    oblasti: {
      "digitalni-marketing": {
        naslov: "Digitalni marketing",
        problem:
          "Društvene mreže traže vreme koje nemate, pa objave izlaze neredovno i teško je reći koji sadržaj donosi upite.",
        isporuke: [
          "Strategija nastupa na mrežama",
          "Vođenje Instagram i Facebook profila",
          "Plan objava",
          "Kratki video sadržaj",
          "Praćenje upita koji stižu iz sadržaja",
        ],
      },
      "sajtovi-i-seo": {
        naslov: "Sajtovi i SEO",
        problem:
          "Kupci vas traže na internetu, ali sajt je spor, zastareo ili ga nema, pa ne nalaze jasne informacije o vašim uslugama.",
        isporuke: [
          "Izrada prezentacionog sajta",
          "Održavanje sajta",
          "Ubrzanje učitavanja",
          "Tehnički i lokalni SEO",
          "Stranice za pojedinačne usluge",
          "Praćenje rezultata pretrage",
        ],
      },
      "ai-automatizacija": {
        naslov: "AI automatizacija",
        problem:
          "Upiti stižu sa više strana, ručno se prepisuju i lako se zaboravi kome još treba odgovoriti.",
        isporuke: [
          "Obrasci za prijem upita",
          "Povezivanje sa CRM-om",
          "Obaveštenja timu",
          "Podsetnici za odgovore",
          "Chatbotovi",
          "AI nacrti odgovora koje proverava zaposleni",
        ],
      },
    },
    zanimaMe: "Zanima me ova usluga",
    saradnja: {
      naslov: "Kako možemo da sarađujemo",
      jednokratna: {
        naziv: "Jednokratna izrada",
        opis: "Dogovorimo obim, uradimo posao i predamo vam ga.",
      },
      mesecna: {
        naziv: "Mesečno održavanje",
        opis: "Iz meseca u mesec vodimo i unapređujemo ono što smo predali.",
      },
    },
  },
  nacinRada: {
    uvod: "Saradnja se odvija u četiri koraka, pa unapred znate šta sledi.",
    koraci: [
      {
        naslov: "Razgovor i dogovor o obimu",
        opis: "Razgovaramo o tome šta vam treba i zajedno dogovaramo šta tačno radimo.",
      },
      {
        naslov: "Izrada",
        opis: "Radimo ono što smo zajedno dogovorili.",
      },
      {
        naslov: "Testiranje",
        opis: "Pre predaje proveravamo da sve radi kako treba.",
      },
      {
        naslov: "Predaja i podrška",
        opis: "Predajemo vam urađeno i odgovaramo na pitanja koja se jave posle predaje. Ako želite, nastavljamo kroz mesečno održavanje.",
      },
    ],
  },
  oNama: {
    predstavljanje: [
      "WebStratify je agencija iz Srbije za digitalni marketing, izradu i održavanje sajtova, SEO i AI automatizaciju.",
      "Naš posao je da malim i srednjim uslužnim firmama pomognemo da ih kupci lakše pronađu i da njihov tim odgovori svakom kupcu.",
    ],
    naslovTrzista: "Gde radimo",
    trzista: [
      {
        naziv: "Region",
        opis: "Firme iz zemalja regiona.",
      },
      {
        naziv: "Međunarodni klijenti",
        opis: "Firme iz inostranstva, sa kojima saradnju možemo da vodimo na engleskom.",
      },
    ],
  },
  cestaPitanja: {
    pitanja: [
      {
        pitanje: "Od čega zavise cena i rok?",
        odgovor:
          "Od obima posla: koliko stranica ili kanala ima, koliko sadržaja pripremamo mi, a koliko vi, i sa koliko alata povezujemo automatizaciju. Kad zajedno dogovorimo obim, šaljemo ponudu sa cenom i rokom.",
      },
      {
        pitanje: "Možete li da unapredite sajt koji već imam?",
        odgovor:
          "Da, ne morate da počinjete od nule. Postojeći sajt možemo da ubrzamo, dodamo stranice za pojedinačne usluge ili unapredimo SEO. Šta tačno radimo dogovaramo na prvom razgovoru.",
      },
      {
        pitanje: "Šta obuhvata mesečno održavanje?",
        odgovor:
          "Iz meseca u mesec vodimo i unapređujemo ono što smo predali: ažuriramo sajt i proveravamo da radi, objavljujemo sadržaj po planu i pratimo da automatizacije rade. Održavanje je izborno: možete ga ugovoriti posle jednokratne izrade, a šta tačno obuhvata dogovaramo sa svakim klijentom posebno.",
      },
      {
        pitanje: "Da li za automatizaciju moram da menjam alate koje već koristim?",
        odgovor:
          "Ne morate. Gde god je moguće, povezujemo alate koje već koristite, na primer mejl, tabelu ili CRM. Ako neki alat to ne omogućava, objasnimo zašto i predložimo zamenu pre nego što bilo šta promenimo.",
      },
    ],
  },
  kontakt: {
    uvod: "Ukratko opišite šta vam treba. Odgovaramo na email adresu koju upišete.",
    polja: {
      ime: "Ime",
      email: "Email",
      oblast: "Oblast saradnje",
      poruka: "Poruka",
    },
    izaberiOblast: "Izaberite oblast",
    preporuka: "Potrebna mi je preporuka",
    dugme: "Pošaljite upit",
    emailUvod: "Radije pišete direktno? Naša adresa je",
    greske: {
      ime: {
        obavezno: "Upišite ime.",
        predugacko: "Ime može imati najviše 100 znakova.",
      },
      email: {
        obavezno: "Upišite email adresu.",
        neispravan: "Upišite ispravnu email adresu, na primer ime@firma.rs.",
      },
      oblast: {
        obavezno: "Izaberite oblast saradnje.",
        nepoznata: "Izaberite oblast saradnje sa liste.",
      },
      poruka: {
        obavezno: "Napišite poruku.",
        predugacko: "Poruka može imati najviše 5.000 znakova.",
      },
    },
    poslato: "Poslato. Hvala na upitu, odgovorićemo na email adresu koju ste upisali.",
    greskaSlanja:
      "Slanje nije uspelo, pa vaš upit nije poslat. Pokušajte ponovo dugmetom „Pošaljite upit” ili ga pošaljite iz svoje mejl aplikacije dugmetom ispod. Ako se mejl ne otvori, kopirajte tekst poruke i pošaljite ga sa svoje adrese.",
    mailto: {
      objasnjenje:
        "Slanje direktno sa sajta trenutno nije dostupno, pa vaš upit nije poslat. Pošaljite ga iz svoje mejl aplikacije: dugme ispod otvara novi mejl sa već upisanom porukom, a vi ga šaljete kao i svaki drugi mejl. Ako se mejl ne otvori, kopirajte tekst poruke i pošaljite ga sa svoje adrese.",
      otvori: "Otvori mejl aplikaciju",
      kopiraj: "Kopiraj tekst poruke",
      kopirano: "Tekst poruke je kopiran. Nalepite ga u mejl na adresu",
      kopiranjeNeuspelo: "Kopiranje nije uspelo. Kopirajte poruku iz forme ručno i pošaljite je na adresu",
      mejl: {
        naslov: "Upit sa sajta WebStratify",
        ime: "Ime",
        oblast: "Oblast saradnje",
        poruka: "Poruka",
      },
    },
  },
  zaglavlje: {
    oznakaMenija: "Glavni meni",
    dugmeMenija: "Meni",
    meni: {
      services: "Usluge",
      process: "Način rada",
      about: "O nama",
      faq: "Česta pitanja",
      contact: "Kontakt",
    },
  },
  podnozje: {
    naslovNavigacije: "Na sajtu",
    jezik: "Jezik",
    prava: "Sva prava zadržana.",
  },
  naVrh: "Nazad na vrh",
  nePostoji: {
    poruka: "Ova stranica ne postoji.",
    nazad: "Nazad na početnu",
  },
} satisfies Sadrzaj;
