# 08: Zaglavlje: providno, pa zamućeno

Specifikacija: `docs/spec/vizuelno-osvezenje-i-animacije.md`. Odluke: `docs/odluke.md`, odeljak „Vizuelno osveženje i animacije”.

**What to build:** Zaglavlje je providno iznad prvog ekrana, a posle skrolovanja prelazi u poluprovidnu `olive-deep` pozadinu sa zamućenjem i tankom donjom linijom (glatki prelaz). Prvi ekran se proteže ispod zaglavlja. Klik na stavku menija glatko skroluje do sekcije.

**Blocked by:** 05

**Status:** done (čeka commit)

**Napomena iz tiketa 05:** prvi ekran sada ima `min-h-[min(calc(100svh-var(--spacing-zaglavlje)),60rem)]` jer je zaglavlje `sticky` u toku stranice. Ako zaglavlje pređe preko prvog ekrana, ukloniti oduzimanje visine zaglavlja i dodati gornji odmak (`components/PrviEkran.tsx`).

- [x] Meni je čitljiv preko svake sekcije, i tamne i krem
- [x] Naslov sekcije posle skoka preko sidra nije ispod zaglavlja
- [x] Bez JS-a zaglavlje ima čitljivu pozadinu
- [x] Uz smanjeno kretanje nema glatkog skrolovanja ni prelaza
- [x] SR/EN prekidač i dalje čuva sekciju

**Urađeno (2026-12-20):** `components/ZaglavljeSkrol.tsx` (klijentski `<header>`, `data-providno` samo na vrhu stranice); zaglavlje je `fixed`, a `PrviEkran` ima `pt-zaglavlje` i `min-h-[min(100svh,60rem)]`. Podrazumevano stanje (bez JS-a i pre hidratacije) je pozadina `olive-deep/80` sa zamućenjem i linijom `okvir-tamni`, u sloju `::before` (prelaz samo preko `opacity`). Glatko skrolovanje je u `globals.css` samo bez smanjenog kretanja, uz `data-scroll-behavior="smooth"` na `<html>` oba root layouta. Panel menija od `md` više nema svoju pozadinu. Na lg+ detalj slojeva ima i masku odozgo (tamni ispod zaglavlja), pa meni na vrhu ima najmanje 7,5:1. Snimci: `screenshots/08-*.png`.
