import type { Metadata } from "next";
import { Stranica } from "@/components/Stranica";
import { en } from "@/content/en";
import { metapodaciVerzije } from "@/lib/metapodaci";

export const metadata: Metadata = metapodaciVerzije("en");

export default function Pocetna() {
  return <Stranica sadrzaj={en} />;
}
