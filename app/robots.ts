import type { MetadataRoute } from "next";
import { adresaNaDomenu } from "@/content/firma";

/** Dozvoljeno indeksiranje celog sajta, uz pokazivač na sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: adresaNaDomenu("/sitemap.xml"),
  };
}
