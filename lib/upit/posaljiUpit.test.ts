import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { posaljiUpit, type Okruzenje, type ZapisLoga } from "./posaljiUpit.ts";

// Ispravan Upit; svaki test menja samo ono što proverava.
const ispravanUpit = {
  ime: "Ana Anić",
  email: "ana@primer.rs",
  oblast: "sajtovi-i-seo",
  poruka: "Treba nam novi sajt za ordinaciju.",
} as const;

function forma(izmene: Record<string, string> = {}): FormData {
  const podaci = new FormData();
  const polja = { ...ispravanUpit, ...izmene };
  for (const [ime, vrednost] of Object.entries(polja)) podaci.set(ime, vrednost);
  return podaci;
}

// Lažni fetch: beleži pozive i vraća zadati odgovor. Podrazumevano je odgovor
// Resend-a na prihvaćen mejl (200, {"id": ...}), po dokumentaciji Resend API-ja.
function lazniFetch(odgovor: () => Response = () => Response.json({ id: "49a3999c-0ce1-4ea6-ab68-afcd6dc2e794" })) {
  const pozivi: { url: string; init: RequestInit }[] = [];
  const fetch = (async (url: string, init: RequestInit) => {
    pozivi.push({ url, init });
    return odgovor();
  }) as typeof globalThis.fetch;
  return { fetch, pozivi };
}

// Podešeno direktno slanje: ključ, pošiljalac i primalac postoje.
function podeseno(fetch: typeof globalThis.fetch): Okruzenje {
  return {
    kljuc: "re_test_123",
    posiljalac: "Forma <forma@send.webstratify.com>",
    primalac: "info@webstratify.com",
    fetch,
    log: () => {},
  };
}

// Okruženje bez API ključa, za testove validacije.
function bezKljuca(): Okruzenje {
  return { kljuc: undefined, posiljalac: undefined, primalac: undefined, fetch: lazniFetch().fetch, log: () => {} };
}

describe("posaljiUpit: nevalidan Upit", () => {
  test("prazna polja vraćaju grešku „obavezno” za svako polje", async () => {
    const ishod = await posaljiUpit(forma({ ime: "", email: "", oblast: "", poruka: "" }), bezKljuca());
    assert.deepEqual(ishod, {
      vrsta: "nevalidno",
      greske: { ime: "obavezno", email: "obavezno", oblast: "obavezno", poruka: "obavezno" },
    });
  });

  test("email bez ispravnog oblika vraća grešku „neispravan” samo za email", async () => {
    for (const email of ["ana", "ana@", "@primer.rs", "ana@primer", "ana anić@primer.rs", "ana@@primer.rs"]) {
      const ishod = await posaljiUpit(forma({ email }), bezKljuca());
      assert.deepEqual(ishod, { vrsta: "nevalidno", greske: { email: "neispravan" } }, email);
    }
  });

  test("oblast van liste vraća grešku „nepoznata” samo za oblast", async () => {
    for (const oblast of ["seo", "Sajtovi i SEO", "usluge"]) {
      const ishod = await posaljiUpit(forma({ oblast }), bezKljuca());
      assert.deepEqual(ishod, { vrsta: "nevalidno", greske: { oblast: "nepoznata" } }, oblast);
    }
  });

  test("predugačko ime i poruka vraćaju grešku „predugacko”, predugačak email je „neispravan”", async () => {
    const ishod = await posaljiUpit(
      forma({ ime: "a".repeat(101), email: `${"a".repeat(250)}@primer.rs`, poruka: "a".repeat(5001) }),
      bezKljuca(),
    );
    assert.deepEqual(ishod, {
      vrsta: "nevalidno",
      greske: { ime: "predugacko", email: "neispravan", poruka: "predugacko" },
    });
  });

  test("ime od 100 i poruka od 5000 znakova nisu greška", async () => {
    const ishod = await posaljiUpit(forma({ ime: "a".repeat(100), poruka: "a".repeat(5000) }), bezKljuca());
    assert.notEqual(ishod.vrsta, "nevalidno");
  });

  test("polja sa samo razmacima su prazna", async () => {
    const ishod = await posaljiUpit(forma({ ime: "   ", poruka: "\n\t " }), bezKljuca());
    assert.deepEqual(ishod, { vrsta: "nevalidno", greske: { ime: "obavezno", poruka: "obavezno" } });
  });

  test("polje koje nedostaje u podacima forme je prazno", async () => {
    const podaci = forma();
    podaci.delete("ime");
    const ishod = await posaljiUpit(podaci, bezKljuca());
    assert.deepEqual(ishod, { vrsta: "nevalidno", greske: { ime: "obavezno" } });
  });

  test("tri Oblasti saradnje i „Potrebna mi je preporuka” nisu greška", async () => {
    for (const oblast of ["digitalni-marketing", "sajtovi-i-seo", "ai-automatizacija", "preporuka"]) {
      const ishod = await posaljiUpit(forma({ oblast }), bezKljuca());
      assert.notEqual(ishod.vrsta, "nevalidno", oblast);
    }
  });
});

describe("posaljiUpit: direktno slanje nije podešeno", () => {
  test("bez API ključa ispravan Upit vraća `nije_podeseno` sa očišćenim podacima, bez poziva fetch-a", async () => {
    for (const kljuc of [undefined, "", "   "]) {
      const { fetch, pozivi } = lazniFetch();
      const ishod = await posaljiUpit(forma({ ime: "  Ana Anić ", poruka: " Treba nam sajt.\n" }), { ...podeseno(fetch), kljuc });
      assert.deepEqual(
        ishod,
        {
          vrsta: "nije_podeseno",
          upit: {
            ime: "Ana Anić",
            email: "ana@primer.rs",
            oblast: "sajtovi-i-seo",
            poruka: "Treba nam sajt.",
          },
        },
        String(kljuc),
      );
      assert.equal(pozivi.length, 0);
    }
  });

  test("ključ bez pošiljaoca ili primaoca je `nije_podeseno`, bez poziva fetch-a", async () => {
    for (const izmena of [{ posiljalac: undefined }, { primalac: "" }]) {
      const { fetch, pozivi } = lazniFetch();
      const ishod = await posaljiUpit(forma(), { ...podeseno(fetch), ...izmena });
      assert.equal(ishod.vrsta, "nije_podeseno", JSON.stringify(izmena));
      assert.equal(pozivi.length, 0);
    }
  });

  test("nevalidan Upit bez API ključa ostaje `nevalidno`", async () => {
    const { fetch } = lazniFetch();
    const ishod = await posaljiUpit(forma({ ime: "" }), { ...podeseno(fetch), kljuc: undefined });
    assert.deepEqual(ishod, { vrsta: "nevalidno", greske: { ime: "obavezno" } });
  });
});

describe("posaljiUpit: slanje preko Resend-a", () => {
  test("Resend prihvati zahtev → `poslato`; mejl ide primaocu, Reply-To je Klijent, piše oblast i jezik", async () => {
    const { fetch, pozivi } = lazniFetch();
    const podaci = forma({ oblast: "ai-automatizacija" });
    podaci.set("jezik", "en");
    const ishod = await posaljiUpit(podaci, podeseno(fetch));

    assert.deepEqual(ishod, { vrsta: "poslato" });
    assert.equal(pozivi.length, 1);
    const [{ url, init }] = pozivi;
    assert.equal(url, "https://api.resend.com/emails");
    assert.equal(init.method, "POST");
    const zaglavlja = new Headers(init.headers);
    assert.equal(zaglavlja.get("Authorization"), "Bearer re_test_123");
    assert.equal(zaglavlja.get("Content-Type"), "application/json");
    const telo = JSON.parse(String(init.body));
    assert.equal(telo.from, "Forma <forma@send.webstratify.com>");
    assert.deepEqual(telo.to, ["info@webstratify.com"]);
    assert.equal(telo.reply_to, "ana@primer.rs");
    assert.match(telo.subject, /AI automatizacija/);
    assert.match(telo.text, /Oblast saradnje: AI automatizacija/);
    assert.match(telo.text, /Jezik stranice: engleski/);
    assert.match(telo.text, /Ana Anić/);
    assert.match(telo.text, /Treba nam novi sajt za ordinaciju\./);
  });

  test("bez polja jezik ili sa nepoznatom vrednošću u mejlu piše srpski", async () => {
    for (const jezik of [undefined, "de"]) {
      const { fetch, pozivi } = lazniFetch();
      const podaci = forma();
      if (jezik) podaci.set("jezik", jezik);
      await posaljiUpit(podaci, podeseno(fetch));
      assert.match(JSON.parse(String(pozivi[0].init.body)).text, /Jezik stranice: srpski/, String(jezik));
    }
  });

  test("Resend odbije zahtev → `greska` sa Upitom za mailto, nikad `poslato`", async () => {
    // Statusi i nazivi grešaka sa stranice grešaka Resend API-ja.
    const greske = [
      [400, "validation_error"],
      [401, "missing_api_key"],
      [403, "validation_error"],
      [422, "missing_required_field"],
      [429, "rate_limit_exceeded"],
      [500, "application_error"],
      [503, "service_unavailable"],
    ] as const;
    for (const [status, name] of greske) {
      const { fetch, pozivi } = lazniFetch(() => Response.json({ statusCode: status, name, message: "…" }, { status }));
      const ishod = await posaljiUpit(forma(), podeseno(fetch));
      assert.deepEqual(ishod, { vrsta: "greska", upit: ispravanUpit }, String(status));
      assert.equal(pozivi.length, 1);
    }
  });

  test("fetch baci izuzetak (mreža, isteklo vreme) → `greska`, nikad `poslato`", async () => {
    // Ovako fetch javlja pad mreže, odnosno prekid posle AbortSignal.timeout.
    const izuzeci = [new TypeError("fetch failed"), new DOMException("The operation timed out.", "TimeoutError")];
    for (const izuzetak of izuzeci) {
      const { fetch } = lazniFetch(() => {
        throw izuzetak;
      });
      const ishod = await posaljiUpit(forma(), podeseno(fetch));
      assert.equal(ishod.vrsta, "greska", izuzetak.name);
    }
  });
});

describe("posaljiUpit: zaštita od spama", () => {
  test("popunjeno skriveno polje → `spam`, fetch nije pozvan", async () => {
    const { fetch, pozivi } = lazniFetch();
    const ishod = await posaljiUpit(forma({ website: "https://spam.example" }), podeseno(fetch));
    assert.deepEqual(ishod, { vrsta: "spam" });
    assert.equal(pozivi.length, 0);
  });

  test("bot dobija isti odgovor kao Klijent dok Upit ne bi bio poslat (nevalidno, nije_podeseno)", async () => {
    const { fetch } = lazniFetch();
    const nevalidan = await posaljiUpit(forma({ ime: "", website: "x", proteklo: "10" }), podeseno(fetch));
    assert.deepEqual(nevalidan, { vrsta: "nevalidno", greske: { ime: "obavezno" } });
    const bezKljuca = await posaljiUpit(forma({ website: "x", proteklo: "10" }), { ...podeseno(fetch), kljuc: undefined });
    assert.equal(bezKljuca.vrsta, "nije_podeseno");
  });

  test("slanje brže od 3 s od učitavanja stranice → `spam`, fetch nije pozvan", async () => {
    for (const proteklo of ["0", "2999", "-5000", "abc"]) {
      const { fetch, pozivi } = lazniFetch();
      const ishod = await posaljiUpit(forma({ proteklo }), podeseno(fetch));
      assert.deepEqual(ishod, { vrsta: "spam" }, proteklo);
      assert.equal(pozivi.length, 0, proteklo);
    }
  });

  test("slanje posle 3 s ili bez izmerenog vremena (forma poslata pre učitavanja JS-a) se šalje", async () => {
    for (const proteklo of ["3000", "45210", undefined]) {
      const { fetch, pozivi } = lazniFetch();
      const ishod = await posaljiUpit(forma(proteklo === undefined ? {} : { proteklo }), podeseno(fetch));
      assert.deepEqual(ishod, { vrsta: "poslato" }, String(proteklo));
      assert.equal(pozivi.length, 1, String(proteklo));
    }
  });
});

describe("posaljiUpit: logovi", () => {
  // Presretnuti loger: beleži sve argumente svih poziva.
  function presretnutiLog() {
    const zapisi: unknown[][] = [];
    return { log: (...argumenti: unknown[]) => void zapisi.push(argumenti), zapisi };
  }

  const odbijeno = () => Response.json({ statusCode: 422, name: "validation_error", message: "…" }, { status: 422 });
  const pucaMreza = () => {
    throw new TypeError("fetch failed");
  };
  // Svaki ishod, sa zapisom koji se očekuje u logu: samo ishod i Resend status.
  const slucajevi: {
    naziv: string;
    izmene: Record<string, string>;
    okruzenje: Partial<Okruzenje>;
    /** Odgovor lažnog fetch-a; podrazumevano Resend prihvata mejl. */
    odgovor?: () => Response;
    zapis: ZapisLoga;
  }[] = [
    { naziv: "nevalidno", izmene: { oblast: "seo" }, okruzenje: {}, zapis: { ishod: "nevalidno" } },
    { naziv: "nije_podeseno", izmene: {}, okruzenje: { kljuc: undefined }, zapis: { ishod: "nije_podeseno" } },
    { naziv: "spam", izmene: { website: "x" }, okruzenje: {}, zapis: { ishod: "spam" } },
    { naziv: "poslato", izmene: {}, okruzenje: {}, zapis: { ishod: "poslato", resendStatus: 200 } },
    { naziv: "greska (Resend odbio)", izmene: {}, okruzenje: {}, odgovor: odbijeno, zapis: { ishod: "greska", resendStatus: 422 } },
    { naziv: "greska (mreža)", izmene: {}, okruzenje: {}, odgovor: pucaMreza, zapis: { ishod: "greska" } },
  ];

  for (const { naziv, izmene, okruzenje, odgovor, zapis } of slucajevi) {
    test(`${naziv}: jedan zapis, samo ishod i Resend status, bez imena, emaila i poruke`, async () => {
      const { log, zapisi } = presretnutiLog();
      await posaljiUpit(forma(izmene), { ...podeseno(lazniFetch(odgovor).fetch), ...okruzenje, log });

      assert.deepEqual(zapisi, [[zapis]]);
      const sve = JSON.stringify(zapisi);
      for (const sadrzaj of [ispravanUpit.ime, ispravanUpit.email, ispravanUpit.poruka]) {
        assert.ok(!sve.includes(sadrzaj), sadrzaj);
      }
    });
  }
});
