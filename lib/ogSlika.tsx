import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Slika za pregled linka (Open Graph), ista za obe jezičke verzije: pozadina slojeva
// (layers.png, bez teksta sa referentnog banera) i znak na mirnom tamnom delu levo.
// Koriste je app/(sr)/opengraph-image.tsx i app/(en)/en/opengraph-image.tsx.

export const velicinaOgSlike = { width: 1200, height: 630 };

// Izvorne dimenzije public/brand/layers.png; promeniti ako se fajl zameni.
const layersSirina = 2172;
const layersVisina = 724;
// Na visini slike (630 px) pozadina je široka 1890 px; pomera se ulevo tako da desni
// detalj slojeva ostane u kadru, a levi tamni deo ostane miran za znak.
const pozadinaSirina = Math.round((layersSirina * velicinaOgSlike.height) / layersVisina);
const pozadinaPomak = velicinaOgSlike.width - pozadinaSirina;

// Znak je vertikalno centriran na levom, tamnom delu.
const znakVelicina = 300;
const znakVrh = (velicinaOgSlike.height - znakVelicina) / 2;
const znakLevo = 110;

// Boja ispod pozadine: --color-olive-deep iz app/globals.css (Satori ne čita CSS promenljive).
const oliveDeep = "#202619";

// Fajlovi ne zavise od zahteva, pa se čitaju jednom (slika se pravi pri build-u).
const pozadina = readFile(join(process.cwd(), "public/brand/layers.png"), "base64");
const znak = readFile(join(process.cwd(), "public/brand/mark-on-dark.svg"), "base64");

export async function ogSlika() {
  const [pozadinaBase64, znakBase64] = await Promise.all([pozadina, znak]);
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", backgroundColor: oliveDeep }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse ne podržava next/image */}
        <img
          src={`data:image/png;base64,${pozadinaBase64}`}
          width={pozadinaSirina}
          height={velicinaOgSlike.height}
          style={{ position: "absolute", top: 0, left: pozadinaPomak }}
          alt=""
        />
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse ne podržava next/image */}
        <img
          src={`data:image/svg+xml;base64,${znakBase64}`}
          width={znakVelicina}
          height={znakVelicina}
          style={{ position: "absolute", top: znakVrh, left: znakLevo }}
          alt=""
        />
      </div>
    ),
    velicinaOgSlike,
  );
}
