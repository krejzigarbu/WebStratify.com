// Mailto režim: tekst Upita za slanje iz mejl aplikacije Klijenta. Bez zavisnosti
// od servera, pa ga koristi i klijentska forma.

/** Lokalizovane oznake u tekstu mejla. */
export type OznakeMejla = { naslov: string; ime: string; oblast: string; poruka: string };

/** Ono što ide u telo mejla; oblast je naziv na jeziku stranice, ne vrednost iz forme. */
export type SadrzajMejla = { ime: string; oblast: string; poruka: string };

/** Telo mejla: ime, Oblast saradnje i poruka. Isti tekst se i kopira. */
export function teloMejla(upit: SadrzajMejla, oznake: OznakeMejla): string {
  return `${oznake.ime}: ${upit.ime}\n${oznake.oblast}: ${upit.oblast}\n\n${oznake.poruka}:\n${upit.poruka}`;
}

// Vrednost parametra mailto adrese (RFC 6068): UTF-8 procentno kodiranje, a novi
// red je CRLF, tj. %0D%0A. encodeURIComponent kodira i &, ?, #, = i razmak (%20, ne +).
function kodiraj(vrednost: string): string {
  return encodeURIComponent(vrednost.replace(/\r\n|\r|\n/g, "\r\n"));
}

export function mailto(primalac: string, naslov: string, telo: string): string {
  return `mailto:${primalac}?subject=${kodiraj(naslov)}&body=${kodiraj(telo)}`;
}
