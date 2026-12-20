import type { MetadataRoute } from "next";
import { adresaNaDomenu } from "@/content/firma";
import { hreflangPutanje, putanje } from "@/content/jezici";

/**
 * Sitemap sa obe jezičke verzije. Svaka stavka navodi sve alternative (i sebe),
 * iste kao hreflang u metapodacima (`hreflangPutanje`).
 * Bez `lastModified`: sa cacheComponents bi `new Date()` sitemap učinio dinamičkim.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(hreflangPutanje).map(([jezik, putanja]) => [jezik, adresaNaDomenu(putanja)]),
  );
  return Object.values(putanje).map((putanja) => ({ url: adresaNaDomenu(putanja), alternates: { languages } }));
}
