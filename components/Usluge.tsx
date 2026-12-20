import { kljuceviOblasti, type Sadrzaj } from "@/content/tip";
import { KarticaSaNagibom } from "./KarticaSaNagibom";
import { klaseOznake } from "./oznaka";
import { PojavaGrupe } from "./PojavaSekcije";
import { RedniBroj } from "./RedniBroj";
import { Romb } from "./Romb";
import { ZanimaMe } from "./ZanimaMe";

// Vrste saradnje, ovim redom; ključ je i React key.
const vrsteSaradnje = ["jednokratna", "mesecna"] as const;

// Telo sekcije Usluge (naslov sekcije crta Stranica): uvod, tri numerisane
// Oblasti saradnje i vrste saradnje. Serverska komponenta; klijentski su samo
// link „Zanima me ova usluga” (ZanimaMe), omotač nagiba kartice (KarticaSaNagibom) i
// omotač pojave (PojavaGrupe).
// Redosled i numeracija dolaze iz kljuceviOblasti; data-oblast nosi stabilan slug.
export function Usluge({ sadrzaj }: { sadrzaj: Sadrzaj }) {
  const { uvod, oznake, oblasti, saradnja, zanimaMe } = sadrzaj.usluge;

  return (
    <>
      <p data-pojava className="mt-6 max-w-2xl text-lg text-olive/80">{uvod}</p>

      {/* Kartice i blok vrsta saradnje ulaze jedno za drugim kad grupa uđe u ekran (data-pojava-clan). */}
      <PojavaGrupe>
        {/* role="list": Safari uz list-none skida semantiku liste. Broj je vizuelni, ol ga već nosi. */}
        <ol role="list" className="mt-12 grid list-none gap-6 p-0 lg:grid-cols-3">
          {kljuceviOblasti.map((kljuc, indeks) => {
            const oblast = oblasti[kljuc];
            const idNaslova = `oblast-${kljuc}-naslov`;
            return (
              // Član pojave (li, nosi transform pojave) sadrži karticu sa nagibom, da se dva
              // transform-a ne sudare; flex: zona kartice se rasteže na punu visinu reda.
              // Kartica: krem površina sa mekom senkom i tankim okvirom (ukras, bez zahteva
              // za kontrast). group/kartica: hover bilo gde na kartici pomera strelicu (ZanimaMe).
              <li key={kljuc} data-oblast={kljuc} data-pojava-clan className="flex">
                <KarticaSaNagibom className="group/kartica flex flex-1 flex-col rounded-2xl border border-olive/10 bg-cream p-6 shadow-meka md:p-8">
                  <RedniBroj indeks={indeks} />
                  <h3 id={idNaslova} className="mt-6 text-2xl">
                    {oblast.naslov}
                  </h3>

                  {/* Tanke linije dele problem i isporuke. */}
                  <dl className="mt-6 border-t border-olive/15">
                    <div className="py-5">
                      <dt className={klaseOznake}>{oznake.problem}</dt>
                      <dd className="mt-1">{oblast.problem}</dd>
                    </div>
                    <div className="border-t border-olive/15 py-5">
                      <dt className={klaseOznake}>{oznake.isporuke}</dt>
                      <dd className="mt-1">
                        <ul className="list-disc space-y-1 pl-5 marker:text-accent">
                          {oblast.isporuke.map((isporuka) => (
                            <li key={isporuka}>{isporuka}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  </dl>

                  {/* mt-auto: link pada na dno kartice, pa su linkovi poravnati u redu. */}
                  <div className="mt-auto border-t border-olive/15 pt-4">
                    <ZanimaMe
                      oblast={kljuc}
                      idKontakta={sadrzaj.sekcije.contact.id}
                      idNaslova={idNaslova}
                      tekst={zanimaMe}
                    />
                  </div>
                </KarticaSaNagibom>
              </li>
            );
          })}
        </ol>

        {/* Vrste saradnje: tamna kartica sa mekom senkom; olive-deep jer narandžasti nazivi
            na njoj imaju kontrast 5,3:1. Tanke linije (okvir-tamni) su ukras. */}
        <div
          data-pojava-clan
          className="mt-12 rounded-2xl bg-olive-deep p-6 text-cream shadow-meka md:p-10"
        >
          <h3 className="text-2xl">{saradnja.naslov}</h3>
          <dl className="mt-6 grid gap-6 md:grid-cols-2 md:gap-10">
            {vrsteSaradnje.map((kljuc) => (
              <div key={kljuc} className="border-t border-okvir-tamni pt-5">
                <dt className="flex items-center gap-2 font-display text-lg font-bold text-accent">
                  <Romb />
                  {saradnja[kljuc].naziv}
                </dt>
                <dd className="mt-2 text-cream/80">{saradnja[kljuc].opis}</dd>
              </div>
            ))}
          </dl>
        </div>
      </PojavaGrupe>
    </>
  );
}
