# 02: Dizajn tokeni i lokalni fontovi

**What to build:** Boje brenda (#343F24 tamna maslinasta, #202619 duboka maslinasta, #FF653C narandžasta, #FAF7EF krem), fontovi i razmaci definisani su na jednom mestu kroz Tailwind v4 temu, pa ih vlasnik menja bez diranja komponenti. Naslovi koriste Space Grotesk Bold, ostali tekst DM Sans, oba učitana lokalno preko `next/font/local`. Google fontovi Geist su uklonjeni.

**Blocked by:** None (can start immediately)

**Status:** done (čeka commit)

- [x] Četiri boje brenda dostupne su kao Tailwind tokeni (npr. `bg-…`, `text-…`)
- [x] Space Grotesk Bold i DM Sans (400, 700) učitavaju se lokalno, bez zahteva ka Google Fonts
- [x] Licence fontova (OFL) su sačuvane uz fontove
- [x] Geist i Geist Mono više se ne koriste
- [x] Pre pisanja koda pročitan je vodič za fontove u dokumentaciji instaliranog Next.js-a
- [x] `npm run build` prolazi

Napomena: tokeni se zovu `olive`, `olive-deep`, `accent`, `cream` (boje), `font-sans` / `font-display` (fontovi), `gutter`, `section` (razmaci) i `content` (najveća širina). `lang` i naslov u layoutu ostaju za tiket 03.
