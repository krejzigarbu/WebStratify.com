import { sr } from "@/content/sr";
import { ogSlika, velicinaOgSlike } from "@/lib/ogSlika";

// Slika za pregled linka ove jezičke verzije; razlikuje se samo opis (alt).
export const alt = sr.metapodaci.opisSlike;
export const size = velicinaOgSlike;
export const contentType = "image/png";

export default function Image() {
  return ogSlika();
}
