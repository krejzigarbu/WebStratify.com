# 12: 3D nagib kartica

Specifikacija: `docs/spec/vizuelno-osvezenje-i-animacije.md`. Odluke: `docs/odluke.md`, odeljak „Vizuelno osveženje i animacije”.

**What to build:** Zajednička kartica sa blagim 3D nagibom prema pokazivaču (nekoliko stepeni), uz dublju meku senku, i vraćanjem u ravan kad pokazivač ode. Primenjeno na kartice usluga.

**Blocked by:** 11

**Status:** done (čeka commit)

- [x] Nagib radi samo uz pokazivač sa hover-om i bez smanjenog kretanja
- [x] Animira se samo `transform`; nema seckanja
- [x] Tekst ostaje oštar i klikabilan; fokus tastaturom ne pokreće nagib
- [x] Na dodir kartica ostaje ravna

## Beleške (2026-12-20)

- Nova klijentska komponenta `components/KarticaSaNagibom.tsx` (decu renderuje server). Motion `hover()` (filtrira dodir po `pointerType`) + provera `(hover: hover)` i smanjenog kretanja. Dok je pokazivač u zoni, `pointermove` i skrol upisuju `perspective(1000px) rotateX() rotateY()` najviše jednom po frejmu; najviše 4° po osi, deo ispod pokazivača se udubi. Glatkoću daje CSS prelaz samo za `transform` (kratko dok prati, srednje pri povratku u ravan).
- Hover zona je spoljni element koji se ne naginje (nagnuta kartica je unutra), pa ivica ne izmiče ispod miša i nema treperenja na ivici.
- Dublja senka: `::after` sa `shadow-meka-lg` kome se menja samo `opacity`. Stanje u `data-nagib="aktivan"` na kartici.
- Usluge: `li` (član pojave, nosi transform pojave) je sada samo `flex` omotač; kartica (krem, okvir, senka, `group/kartica`) je unutar `KarticaSaNagibom`, pa se transformi ne sudaraju.
- Provera u headless Chrome-u (1440 px): miš na kartici → nagib i senka 1, izlazak → `transform: none`, senka 0; klik na „Zanima me” dok je kartica nagnuta → `?oblast=digitalni-marketing#kontakt`, fokus na izboru oblasti; fokus tastaturom, smanjeno kretanje (i uključeno tokom hover-a), dodir (375 px, `hover: none`) i dodir uz hover medij → ravna kartica; spor ulazak preko donje ivice → `data-nagib` se postavi jednom. 120 pomeraja miša: bez dugih frejmova, p95 17 ms, CLS 0. `npm test` (30/30), lint, tsc i build prolaze.
- Snimak: `screenshots/v2-12-sr-1440-nagib.png`.
- Code review (standardi + spec), ispravljeno: treperenje na ivici (hover zona koja se ne naginje), smanjeno kretanje uključeno tokom hover-a vraća karticu u ravan, skrol tokom hover-a preračunava nagib, unmount tokom hover-a vraća karticu u ravan, tačniji komentari, zapis u `docs/odluke.md`.
- Otvoreno za vlasnika: (1) smer nagiba (deo pod mišem se udubljuje; može i obrnuto) i jačina (4°); (2) odluke.md (red „Usluge”) kaže „nagib na širokom ekranu”, a spec „samo uz pokazivač sa hover-om”: sada radi na svakoj širini sa mišem; (3) uz smanjeno kretanje izostaje i dublja senka (kod dugmeta senka ostaje); (4) za tamne kartice (tiket 13) senka olive-deep se ne vidi, pa komponenta tada treba drugu senku; (5) `(hover: hover)` gleda glavni ulaz, pa tablet sa mišem nema nagib (`any-hover` bi ga uključio); (6) ako se taster miša drži i prevuče van kartice, kartica ostaje nagnuta do puštanja tastera (ponašanje Motion `hover()`).
