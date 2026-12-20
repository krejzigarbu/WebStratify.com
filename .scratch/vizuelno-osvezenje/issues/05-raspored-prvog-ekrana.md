# 05: Novi raspored prvog ekrana

Specifikacija: `docs/spec/vizuelno-osvezenje-i-animacije.md`. Odluke: `docs/odluke.md`, odeljak „Vizuelno osveženje i animacije”.

**What to build:** Prvi ekran ima visinu `100svh` (sa razumnim maksimumom), a detalj slojeva ide do desne ivice, iza teksta. Tačka na kraju slogana je narandžasta, a tekst slogana u sadržaju se ne menja. Na dnu je traka sa nazivima tri Oblasti saradnje i rombovima, a od `md` desno stoji „↓ Usluge” (link na Usluge), sa strelicom koja blago pulsira (CSS). Na mobilnom ostaje redosled: tekst, dugmad, pa traka slojeva.

**Blocked by:** 01, 03

**Status:** done (čeka commit)

- [x] Naslov i uvod ne idu preko slojeva na 1024 i 1440 px
- [x] Nazivi oblasti dolaze iz postojećeg sadržaja (SR i EN)
- [x] Dekorativni elementi su skriveni od čitača ekrana
- [x] Uz smanjeno kretanje strelica ne pulsira
- [x] Snimci na 375, 768, 1024 i 1440 px za SR i EN (`screenshots/v2-05-*.png`)
