import { adresaNaDomenu, firma } from "@/content/firma";

/**
 * Organization JSON-LD samo sa poznatim podacima: ime, domen, email i logo (docs/odluke.md).
 * Bez adrese, telefona i društvenih mreža dok ih vlasnik ne dostavi.
 * Logo je verzija za svetlu podlogu jer ga pretraživači prikazuju na beloj pozadini.
 */
const organizacija = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: firma.ime,
  url: firma.domen,
  email: firma.email,
  logo: adresaNaDomenu("/brand/logo-on-light.svg"),
} as const;

/**
 * `<script type="application/ld+json">` sa podacima o firmi. `<` se zamenjuje sa `\u003c`
 * (preporuka iz Next.js vodiča za JSON-LD), da sadržaj ne može da zatvori script tag.
 */
export function OrganizacijaJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizacija).replace(/</g, "\\u003c") }}
    />
  );
}
