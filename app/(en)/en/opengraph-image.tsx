import { en } from "@/content/en";
import { ogSlika, velicinaOgSlike } from "@/lib/ogSlika";

// Slika za pregled linka ove jezičke verzije; razlikuje se samo opis (alt).
export const alt = en.metapodaci.opisSlike;
export const size = velicinaOgSlike;
export const contentType = "image/png";

export default function Image() {
  return ogSlika();
}
