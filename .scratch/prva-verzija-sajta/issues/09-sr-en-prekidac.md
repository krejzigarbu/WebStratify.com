# 09: SR/EN prekidač koji čuva sekciju

**What to build:** Klijent prekidačem SR/EN prelazi na drugi jezik i ostaje na istoj sekciji: npr. `/#usluge` vodi na `/en#services`, a `/en#contact` na `/#kontakt`. Prekidač čita trenutni hash i prevodi ga preko stabilnog ključa sekcije. Prelaz ponovo učitava stranicu (ADR 0002).

**Blocked by:** 07 (Zaglavlje i meni)

**Status:** done (čeka commit)

- [x] Prekidač je vidljiv u zaglavlju i u mobilnom meniju
- [x] Hash svake sekcije se tačno prevodi u oba smera
- [x] Bez hash-a prekidač vodi na vrh druge verzije
- [x] Nepoznat hash vodi na vrh druge verzije, bez greške
- [x] Bez JavaScript-a prekidač i dalje vodi na drugu verziju (bez sekcije)

Urađeno: klijentska komponenta `components/PrekidacJezika.tsx` je poslednja stavka menija u `Zaglavlje.tsx`. Od md je u redu sa stavkama, odvojena uspravnom crtom; ispod md je u mobilnom panelu, ispod vodoravne crte.
- `content/jezici.ts`: `putanje` (`/`, `/en`) i `drugaVerzija(jezik)`, koja vraća sve što prekidač treba o drugoj verziji (jezik, putanja, oznaka, naziv i mapa sidara: lokalizovan id → id na drugom jeziku, preko `kljuceviSekcija`). Mapa se računa na serveru i prosleđuje komponenti, pa u klijentski paket ne ulaze tekstovi.
- Komponenta čita hash kroz `useSyncExternalStore` (događaj `hashchange`). Na serveru i bez JS-a hash je prazan, pa `href` vodi na vrh druge verzije. Posle hidratacije `href` uvek pokazuje tačnu adresu, pa rade i otvaranje u novom tabu i pregled adrese na hover.
- Nepoznat hash (`#top` sa loga, `#nepostoji`, `#toString`, prazan) vodi na vrh druge verzije. Provera ide kroz `Object.hasOwn`, da hash ne pogodi nasleđena svojstva objekta.
- Običan `<a>` (ne `next/link`): prelaz ponovo učitava stranicu (ADR 0002).
- Novo polje sadržaja `nazivJezika` (`{ oznaka: "SR", naziv: "Srpski" }` / `{ "EN", "English" }`) opisuje jezik na samom tom jeziku. Link ima `lang` i `hrefLang` jezika cilja i `aria-label` npr. „English (EN)”, u kome je i vidljiva oznaka.

Provereno kroz Chrome DevTools protokol na produkcionom buildu (`screenshots/09-*.png`), 43 provere, sve prolaze. Svih pet sekcija prevodi se u oba smera, a klik zaista vodi na drugu verziju i sekciju (tačan `lang`). Bez hash-a i sa nepoznatim hash-om `href` vodi na vrh. `href` prati klik na stavku menija i na logo. Prekidač je vidljiv na 1440 i 768 px u zaglavlju, a na 375 px u otvorenom meniju, bez horizontalnog skrolovanja. Tab dolazi do prekidača i okvir fokusa je vidljiv. Uz isključen JavaScript `href` vodi na drugu verziju. U konzoli nema grešaka.

Posle pregleda:
- Pet propova prekidača spojeno je u jedan tip `DrugaVerzija`, koji vraća `drugaVerzija(jezik)`. `Zaglavlje` više ne čita sadržaj drugog jezika direktno, a `jezik` je tipa `Jezik`.
- Klase stavke menija su jedna konstanta `stavkaMenija`, zajednička za sekcije i prekidač.
- Hash se čita i u trenutku klika, jer `pushState` ne okida `hashchange` (važno za buduću formu i preizbor oblasti). Hash se dekodira (`decodeURIComponent`), a neispravno kodiran vodi na vrh.
- `app/global-not-found.tsx` koristi `putanje` umesto ručno pisanih `/` i `/en`.
- Ispravljeni su zastareli komentari u `MobilniMeni.tsx` i `fokus.ts`. U `docs/odluke.md` „aktivna sekcija” je postala „sekcija iz trenutnog hash-a”: skrol bez promene hash-a se ne prati, po specifikaciji.
- Provera je dopunjena: `pushState` pa klik, kodiran i neispravno kodiran hash. Svih 46 provera prolazi.
- Otvoreno (nasleđeno iz tiketa 08): bez JS-a ispod md panel menija je skriven, pa je i prekidač tamo nedostupan. Bez JS-a radi od md naviše.
