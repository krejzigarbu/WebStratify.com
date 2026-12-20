// Vizuelni redni broj stavke numerisane liste (01, 02, …), za kartice usluga i koraka
// Načina rada: krupan broj sa narandžastom tačkom, kao tačka na kraju naslova prvog ekrana.
// aria-hidden: redosled čitačima ekrana već saopštava <ol>.
// Broj nasleđuje boju teksta (na kremu taman, jer narandžasta tamo ima samo 2,7:1;
// na tamnoj kartici krem), a narandžasta je samo detalj.
export function RedniBroj({ indeks }: { indeks: number }) {
  const broj = String(indeks + 1).padStart(2, "0");

  return (
    <span aria-hidden="true" className="font-display text-5xl leading-none font-bold tracking-tight">
      {broj}
      <span className="text-accent">.</span>
    </span>
  );
}
