import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { fontVariables } from "./fonts";
import detaljSlojeva from "@/public/brand/layers-detalj.png";
import { firma } from "@/content/firma";
import { sr } from "@/content/sr";
import { en } from "@/content/en";
import { putanje } from "@/content/jezici";
import { osnovaDugmeta, dugmeGlavno, dugmeSporednoTamno, StrelicaDugmeta } from "@/components/dugme";
import "./globals.css";

// Globalna 404 (dva root layouta, nema gornjeg app/layout.tsx).
// Jezik tražene adrese nije poznat, pa je stranica dvojezična: srpski je primarni
// (glavno dugme), engleski je sporedno dugme sa lang="en".
//
// Isti izgled kao prvi ekran: tamna podloga, krupan naslov, dugmad-pilule i detalj
// presavijenih slojeva. Nema animacija (ni na skrol ni po učitavanju), pa ni JsOznaka:
// sve je odmah vidljivo i bez JS-a.
//
// Uski ekran (< lg): tekst i dugmad, pa detalj kao traka na dnu, stopljen u tamnu pozadinu.
// Široki ekran (lg+): detalj je apsolutno desno, iza teksta, stopljen ulevo.
export const metadata: Metadata = {
  title: `404 · ${firma.ime}`,
};

export default function GlobalNotFound() {
  return (
    <html lang={sr.jezik} className={`${fontVariables} h-full antialiased`} data-scroll-behavior="smooth">
      <body className="min-h-full flex flex-col">
        <main className="relative isolate flex min-h-svh flex-1 flex-col overflow-hidden bg-olive-deep text-cream">
          <div className="flex flex-1 items-center px-gutter py-section">
            <div className="mx-auto w-full max-w-content">
              <div className="max-w-xl">
                <h1 className="text-naslov-1">
                  {/* Narandžasta tačka kao na kraju slogana prvog ekrana; dekorativna. */}
                  404<span aria-hidden="true" className="text-accent">.</span>
                </h1>
                <p className="mt-6 text-lg">{sr.nePostoji.poruka}</p>
                <p lang={en.jezik} className="mt-2 text-lg text-cream/80">
                  {en.nePostoji.poruka}
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                  <Link href={putanje.sr} className={`${osnovaDugmeta} ${dugmeGlavno}`}>
                    {sr.nePostoji.nazad}
                    <StrelicaDugmeta />
                  </Link>
                  <Link href={putanje.en} lang={en.jezik} className={`${osnovaDugmeta} ${dugmeSporednoTamno}`}>
                    {en.nePostoji.nazad}
                    <StrelicaDugmeta />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Dekorativno (alt="" i aria-hidden). Maske kao u prvom ekranu: uska traka se
              gore stapa u tamnu pozadinu; na širokom ekranu detalj se stapa ulevo, ka tekstu.
              Širine (lg:w-2/5, xl:w-1/2, max-w-198 = 792 px isečka) i sizes prate PrviEkran.tsx:
              ako se tamo promene, promeni ih i ovde. eager: od lg je slika u prvom ekranu. */}
          <div
            aria-hidden="true"
            className="relative h-48 w-full [mask-image:linear-gradient(to_bottom,transparent,black_40%)] sm:h-64 lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:h-auto lg:w-2/5 lg:max-w-198 xl:w-1/2 lg:[mask-image:linear-gradient(to_right,transparent,black_35%)]"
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
          </div>
        </main>
      </body>
    </html>
  );
}
