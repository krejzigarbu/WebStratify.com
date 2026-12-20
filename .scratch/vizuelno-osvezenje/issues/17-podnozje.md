# 17: Podnožje

Specifikacija: `docs/spec/vizuelno-osvezenje-i-animacije.md`. Odluke: `docs/odluke.md`, odeljak „Vizuelno osveženje i animacije”.

**What to build:** Tamno podnožje u novom stilu (tipografija, razmaci, tanka linija), sa istim podacima: ime, domen i email.

**Blocked by:** 01

**Status:** done (čeka commit)

- [x] Email ostaje mailto link koji može da se označi i kopira
- [x] Fokus i hover su vidljivi
- [x] Snimci na 375 i 1440 px

## Beleške (2026-12-20)

- `components/Podnozje.tsx`: tamna podloga ostaje; gornja tanka linija `border-okvir-tamni` u širini sadržaja (odvaja ga od tamnog Kontakta), `py-12`. Levo ime (`font-display text-3xl`, narandžasta tačka `aria-hidden`) i ispod domen (`text-sm text-cream/80`); desno (od md, vertikalno centriran) ili ispod email. Email: mailto, podvučen narandžastom, hover narandžast, `fokus`, `min-h-12`.
- Provera (headless Chrome, `next start`), SR i EN, 375, 768 i 1440 px: podloga rgb(32 38 25), linija 1 px, link 48 px visok, `user-select: auto`, `href` mailto, tekst se označava („info@webstratify.com”), bez vodoravnog preliva; fokus tastaturom (Tab): `:focus-visible`, narandžasti okvir 2 px; hover: narandžast tekst.
- `npm test` (30/30), lint, tsc i build prolaze.
- Snimci: `screenshots/v2-17-{sr,en}-{375,768,1440}-podnozje.png`, `v2-17-sr-1440-fokus.png`, `v2-17-sr-1440-hover.png`.
- Otvoreno za vlasnika: tačka posle imena je ukras (skrivena od čitača), ali se kopira uz ime ako se ono označi.
- Code review (standardi + spec), ispravljeno:
  - od md ime i email su vertikalno centrirani (`md:items-center`), jer je uz `items-end` tekst emaila (link visok 48 px) stajao oko 12 px iznad linije domena;
  - komentar uz `{" "}`: razmak razdvaja ime i domen samo za čitač ekrana (kopiranje ih razdvaja i bez njega);
  - u `docs/odluke.md`: tačka u naslovu prvog ekrana je deo teksta, a ovde je samo ukras (`aria-hidden`);
  - dodati snimci na 768 px (spec traži 375, 768 i 1440).
  - Nije menjano (procena): iste klase email linka u `Kontakt.tsx` i `Podnozje.tsx` mogle bi u zajedničku konstantu; `transition-colors` na hover-u je postojeći obrazac.
  Ponovljena provera u Chrome-u daje iste rezultate; lint, tsc i build prolaze.
