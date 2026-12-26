import type { ReactNode } from "react";
import { CestaPitanja } from "./CestaPitanja";
import { Kontakt } from "./Kontakt";
import { NaVrh } from "./NaVrh";
import { NacinRada } from "./NacinRada";
import { OrganizacijaJsonLd } from "./OrganizacijaJsonLd";
import { ONama } from "./ONama";
import { Podnozje } from "./Podnozje";
import { PrviEkran } from "./PrviEkran";
import { osnovaOznake } from "./oznaka";
import { PojavaSekcije } from "./PojavaSekcije";
import { Romb } from "./Romb";
import { Usluge } from "./Usluge";
import { Zaglavlje } from "./Zaglavlje";
import { kljuceviSekcija, type KljucSekcije, type Sadrzaj } from "@/content/tip";

// Omotač sekcije: podloga i, samo na tamnoj, opcioni dijagonalni rez donje ivice (rez-dole,
// ugao iz --rez-dijagonale). Rez je samo clip-path: isečeni deo otkriva krem pozadinu body-ja,
// pa sme da stoji samo na tamnoj sekciji iza koje sledi krem (tip ne dozvoljava rez na kremu).
type Omotac = { podloga: "krem" } | { podloga: "tamna" | "tamna-mreza"; rezDole?: true };
type Podloga = Omotac["podloga"];

// Ritam sekcija: jedino mesto gde se biraju podloga i rez. Prvi ekran i podnožje su uvek
// tamni; rez prvi ekran → Usluge je u PrviEkran. Ostale ivice su ravne.
const omotaciSekcija: Record<KljucSekcije, Omotac> = {
  services: { podloga: "krem" },
  process: { podloga: "tamna-mreza", rezDole: true }, // Način rada → O nama (krem)
  about: { podloga: "krem" },
  faq: { podloga: "krem" },
  contact: { podloga: "tamna" },
};

// Vertikalni odmak i ivica omotača. Uz rez je donji odmak veći za visinu reza,
// da rez ne seče sadržaj ni na desnoj ivici.
const ivicaRavna = "py-section";
const ivicaSaRezom = "rez-dole pt-section pb-[calc(var(--spacing-section)+var(--rez-dijagonale))]";

// Klase omotača i oznake za svaku podlogu. Na tamnoj: cream/80 za oznaku ima 9,8:1 na olive-deep.
const klasePodloge: Record<Podloga, { sekcija: string; oznaka: string }> = {
  krem: { sekcija: "bg-cream text-olive-deep", oznaka: "text-olive/80" },
  tamna: { sekcija: "bg-olive-deep text-cream", oznaka: "text-cream/80" },
  "tamna-mreza": { sekcija: "bg-olive-deep text-cream tackasta-mreza", oznaka: "text-cream/80" },
};

// Zajednička jednostrana stranica; jezik određuje samo prosleđeni sadržaj.
// Svaka sekcija ima isti omotač (podloga i rez iz omotaciSekcija), oznaku i naslov; telo dolazi
// iz telaSekcija (Record: provera tipova javlja ako nekoj sekciji nedostaje telo).
// Oznaka je običan tekst, ne naslov; sekcija je imenovana naslovom-frazom (h2).
export function Stranica({ sadrzaj }: { sadrzaj: Sadrzaj }) {
  const telaSekcija: Record<KljucSekcije, ReactNode> = {
    services: <Usluge sadrzaj={sadrzaj} />,
    process: <NacinRada sadrzaj={sadrzaj} />,
    about: <ONama sadrzaj={sadrzaj} />,
    faq: <CestaPitanja sadrzaj={sadrzaj} />,
    contact: <Kontakt sadrzaj={sadrzaj} />,
  };

  return (
    <>
      <OrganizacijaJsonLd />
      <Zaglavlje sadrzaj={sadrzaj} />
      <main className="flex-1">
        <PrviEkran sadrzaj={sadrzaj} />

        {kljuceviSekcija.map((kljuc) => {
          const sekcija = sadrzaj.sekcije[kljuc];
          const omotac = omotaciSekcija[kljuc];
          const klase = klasePodloge[omotac.podloga];
          const ivica = "rezDole" in omotac && omotac.rezDole ? ivicaSaRezom : ivicaRavna;
          return (
            <section
              key={kljuc}
              id={sekcija.id}
              aria-labelledby={`${sekcija.id}-naslov`}
              className={`px-gutter ${ivica} ${klase.sekcija}`}
            >
              {/* Pojava: oznaka, naslov i uvod tela (data-pojava) ulaze jedno za drugim. */}
              <PojavaSekcije className="mx-auto max-w-content">
                <p
                  data-pojava
                  className={`flex items-center gap-2 ${osnovaOznake} ${klase.oznaka}`}
                >
                  <Romb className="romb-okret" />
                  {sekcija.oznaka}
                </p>
                <h2 id={`${sekcija.id}-naslov`} data-pojava className="mt-4 text-naslov-2">
                  {sekcija.naslov}
                </h2>
                {telaSekcija[kljuc]}
              </PojavaSekcije>
            </section>
          );
        })}
      </main>

      <Podnozje sadrzaj={sadrzaj} />
      <NaVrh oznaka={sadrzaj.naVrh} />
    </>
  );
}
