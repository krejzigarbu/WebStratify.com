import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { adresaIzbora, izborIzUrla } from "./preizborOblasti.ts";

describe("preizbor oblasti iz linka „Zanima me ova usluga”", () => {
  test("link vodi na kontakt sekciju sa oblašću u URL parametru", () => {
    assert.equal(adresaIzbora("sajtovi-i-seo", "kontakt"), "?oblast=sajtovi-i-seo#kontakt");
    assert.equal(adresaIzbora("ai-automatizacija", "contact"), "?oblast=ai-automatizacija#contact");
  });

  test("forma iz adrese linka čita istu oblast, za svaku od tri oblasti", () => {
    for (const oblast of ["digitalni-marketing", "sajtovi-i-seo", "ai-automatizacija"] as const) {
      const search = new URL(adresaIzbora(oblast, "kontakt"), "https://webstratify.com/").search;
      assert.equal(izborIzUrla(search), oblast);
    }
  });

  test("oblast se čita i kad URL nosi druge parametre", () => {
    assert.equal(izborIzUrla("?utm_source=linkedin&oblast=digitalni-marketing"), "digitalni-marketing");
  });

  test("bez parametra nema izbora", () => {
    assert.equal(izborIzUrla(""), null);
    assert.equal(izborIzUrla("?utm_source=linkedin"), null);
  });

  test("nepoznata ili prazna vrednost ne bira ništa", () => {
    assert.equal(izborIzUrla("?oblast=nepostoji"), null);
    assert.equal(izborIzUrla("?oblast="), null);
    assert.equal(izborIzUrla("?oblast=Sajtovi-i-SEO"), null);
    // Nasleđena svojstva objekta nisu oblast.
    assert.equal(izborIzUrla("?oblast=toString"), null);
  });
});
