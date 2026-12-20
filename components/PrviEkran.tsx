import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
// Isečak desnog dela layers.png (792×724), da se detalj ne razvlači iz široke trake.
// Širina dela sa slikom je ograničena na 792 px (max-w-198), koliko isečak ima piksela.
import detaljSlojeva from "@/public/brand/layers-detalj.png";
import { kljuceviOblasti, type Sadrzaj } from "@/content/tip";
import { osnovaDugmeta, dugmeGlavno, dugmeSporednoTamno, StrelicaDugmeta } from "./dugme";
import { fokus } from "./fokus";
import { osnovaOznake } from "./oznaka";
import { Romb } from "./Romb";
import { SlojeviPrvogEkrana } from "./SlojeviPrvogEkrana";

// Prvi ekran: slogan, uvod i dva dugmeta na mirnom tamnom delu, krupan detalj presavijenih
// slojeva (nastavak LinkedIn identiteta) i donja traka sa tri Oblasti saradnje.
//
// Visina: ceo ekran (100svh, ne menja se kad se traka pregledača sakrije), najviše 60rem,
// da na vrlo visokom ekranu tekst ne ostane izgubljen. min-h, ne h: kad sadržaj ne stane
// (telefon), prvi ekran raste, ništa se ne seče. Fiksirano zaglavlje stoji preko vrha prvog
// ekrana (providno), pa gornji odmak pt-zaglavlje drži tekst ispod njega, a pozadina i
// detalj slojeva (lg+, apsolutno od vrha) idu do vrha ekrana.
//
// Uski ekran (< lg): tekst, dugmad, pa detalj kao traka u toku stranice, pa donja traka.
// Široki ekran (lg+): detalj je apsolutno, od vrha do dna i do desne ivice, iza teksta;
// do xl je uži (2/5), da naslov i uvod na 1024 px ne idu preko slojeva.
//
// Donja ivica ima dijagonalni rez (rez-dole) ka Uslugama; isečeni deo otkriva krem pozadinu
// body-ja. Donji odmak visine reza (pb-(--rez-dijagonale)) drži donju traku i „↓ Usluge”
// iznad reza. Rez je samo clip-path: dekorativan, ne postoji za čitač ekrana.
//
// Pojava po učitavanju: reči slogana, pa uvod, pa dugmad, jedno za drugim (klasa
// pojava-ucitavanja i redosled --i, globals.css). To je CSS, ne Motion: kreće od prvog
// iscrtavanja, ne čeka učitavanje JS paketa ni skrol, i važi samo uz html[data-js]
// i bez smanjenog kretanja (inače je sve odmah vidljivo).
export function PrviEkran({ sadrzaj }: { sadrzaj: Sadrzaj }) {
  const { prviEkran, sekcije, usluge } = sadrzaj;
  // Reči slogana se pojavljuju jedna za drugom; uvod i dugmad dolaze posle poslednje.
  const reci = prviEkran.naslov.split(" ");
  const brojReci = reci.length;

  return (
    <section className="relative isolate flex min-h-[min(100svh,60rem)] pt-zaglavlje flex-col overflow-hidden bg-olive-deep pb-(--rez-dijagonale) text-cream rez-dole">
      {/* Ispod lg detalj sledi odmah posle dugmadi, pa je donji odmak manji od py-section. */}
      <div className="flex flex-1 items-center px-gutter pt-section pb-10 lg:py-section">
        <div className="mx-auto w-full max-w-content">
          {/* Krupan naslov ima širi okvir (dva reda na širokom ekranu); uvod i dugmad ostaju u max-w-xl. */}
          <div className="max-w-3xl">
            <h1 className="text-naslov-1" data-slogan>
              <Slogan naslov={prviEkran.naslov} reci={reci} />
            </h1>
            <p className="pojava-ucitavanja mt-6 max-w-xl text-lg text-cream/80" style={redosled(brojReci)}>
              {prviEkran.uvod}
            </p>
            <div className="mt-10 flex max-w-xl flex-col gap-4 sm:flex-row sm:flex-wrap">
              <a
                href={`#${sekcije.contact.id}`}
                className={`pojava-ucitavanja ${osnovaDugmeta} ${dugmeGlavno}`}
                style={redosled(brojReci + 1)}
              >
                {prviEkran.dugmeUpit}
                <StrelicaDugmeta />
              </a>
              <a
                href={`#${sekcije.services.id}`}
                className={`pojava-ucitavanja ${osnovaDugmeta} ${dugmeSporednoTamno}`}
                style={redosled(brojReci + 2)}
              >
                {prviEkran.dugmeUsluge}
                <StrelicaDugmeta />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Dekorativno: alt="" i aria-hidden (u SlojeviPrvogEkrana), da ga čitači ekrana preskoče.
          Uski ekran: traka ispod dugmadi, gore se stapa u tamnu pozadinu.
          Široki ekran: desno, stapa se ulevo, ka donjoj traci i ka vrhu (tri maske, presek),
          da tekst donje trake, „↓ Usluge” i meni u providnom zaglavlju ostanu čitljivi preko slojeva.
          Parallax (lg+) i svetlosni prelaz su u SlojeviPrvogEkrana. */}
      <SlojeviPrvogEkrana
        className="relative h-64 w-full [mask-image:linear-gradient(to_bottom,transparent,black_40%)] sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:h-auto lg:w-2/5 lg:max-w-198 xl:w-1/2 lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(to_right,transparent,black_35%),linear-gradient(to_top,transparent,black_9rem),linear-gradient(to_bottom,transparent_var(--spacing-zaglavlje),black_calc(var(--spacing-zaglavlje)*3))]"
      >
        <Image
          src={detaljSlojeva}
          alt=""
          fill
          sizes="(min-width: 1280px) min(50vw, 792px), (min-width: 1024px) 40vw, 100vw"
          loading="eager"
          placeholder="blur"
          className="object-cover object-right"
        />
      </SlojeviPrvogEkrana>

      {/* Donja traka: nazivi tri Oblasti saradnje (iz sadržaja Usluga), sa rombovima između.
          Rombovi su dekorativni (Romb je aria-hidden), pa čitač ekrana čuje samo listu naziva. */}
      <div className="border-t border-okvir-tamni px-gutter">
        <div className="mx-auto flex min-h-16 max-w-content items-center justify-between gap-6 py-4">
          <ul className={`flex flex-wrap items-center gap-x-3 gap-y-2 text-cream/80 ${osnovaOznake}`}>
            {kljuceviOblasti.map((kljuc, i) => (
              <li key={kljuc} className="flex items-center gap-3">
                {i > 0 && <Romb />}
                {usluge.oblasti[kljuc].naslov}
              </li>
            ))}
          </ul>

          {/* „↓ Usluge”: samo od md (na telefonu sekcija već sledi odmah ispod). */}
          <a
            href={`#${sekcije.services.id}`}
            className={`${fokus} hidden min-h-12 shrink-0 items-center gap-2 text-cream transition-colors hover:text-accent md:inline-flex ${osnovaOznake}`}
          >
            <StrelicaDole />
            {sekcije.services.oznaka}
          </a>
        </div>
      </div>
    </section>
  );
}

// Redni broj u nizu pojave po učitavanju (--i; razmak je u globals.css).
function redosled(i: number) {
  return { "--i": i } as CSSProperties;
}

// Slogan, reč po reč, sa narandžastom tačkom na kraju. Tekst u sadržaju se ne menja.
// Čitač ekrana čita slogan kao jednu celinu (sr-only); reči u posebnim elementima su
// samo prikaz (aria-hidden), jer bi ih neki čitači inače izgovarali odvojeno.
// Tačka ostaje u istom elementu kao poslednja reč, da se ne prelomi u novi red.
function Slogan({ naslov, reci }: { naslov: string; reci: string[] }) {
  return (
    <>
      <span className="sr-only">{naslov}</span>
      <span aria-hidden="true">
        {reci.map((rec, i) => {
          const poslednja = i === reci.length - 1;
          const saTackom = poslednja && rec.endsWith(".");
          return (
            <Fragment key={i}>
              <span className="pojava-ucitavanja inline-block" style={redosled(i)}>
                {saTackom ? rec.slice(0, -1) : rec}
                {saTackom && <span className="text-accent">.</span>}
              </span>
              {!poslednja && " "}
            </Fragment>
          );
        })}
      </span>
    </>
  );
}

// Strelica ↓ (sopstveni SVG), dekorativna: tekst linka kaže kuda vodi.
// Blago pulsira nadole (animate-pulsiranje-strelice, globals.css); uz smanjeno kretanje miruje.
function StrelicaDole() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4 shrink-0 motion-safe:animate-pulsiranje-strelice"
    >
      <path d="M8 2.5v11M3.5 9 8 13.5 12.5 9" />
    </svg>
  );
}
