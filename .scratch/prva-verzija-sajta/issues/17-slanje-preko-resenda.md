# 17: Slanje preko Resend-a (`poslato` / `greska`)

**What to build:** Kad je API ključ podešen, ispravan Upit stiže na info@webstratify.com preko direktnog HTTP poziva ka Resend API-ju (bez SDK-a). Reply-To je email Klijenta, a u mejlu piše izabrana Oblast saradnje i jezik stranice. Klijent vidi „Poslato” tek kad Resend prihvati zahtev. Ako Resend odbije zahtev ili mreža ne uspe, Klijent vidi jasnu poruku, može da pokuša ponovo, a ponuđen mu je i mailto. Ključ, pošiljalac i primalac dolaze iz serverskih promenljivih okruženja. Klijent ne dobija automatski potvrdni mejl.

**Blocked by:** 16 (Mailto režim)

**Status:** done (čeka commit)

- [x] Ispravan Upit + uspešan odgovor Resend-a → `poslato`; zahtev ima tačnog primaoca, Reply-To i oblast (test sa lažnim fetch-om)
- [x] Resend vrati grešku → `greska`, nikad `poslato` (test)
- [x] Fetch baci izuzetak → `greska`, nikad `poslato` (test)
- [x] UI kod `greska` nudi ponovni pokušaj i mailto, na oba jezika
- [x] Tokom provere se ne šalju stvarni mejlovi
