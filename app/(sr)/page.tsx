import type { Metadata } from "next";
import { Stranica } from "@/components/Stranica";
import { sr } from "@/content/sr";
import { metapodaciVerzije } from "@/lib/metapodaci";

export const metadata: Metadata = metapodaciVerzije("sr");

export default function Pocetna() {
  return <Stranica sadrzaj={sr} />;
}
