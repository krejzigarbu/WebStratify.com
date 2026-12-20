// Narandžasti romb, dekorativni detalj brenda (oznake sekcija, nazivi vrsta saradnje u Uslugama).
// Sopstveni SVG, skriven od čitača ekrana; veličina prati veličinu teksta (0,7em).
// className dodaje ponašanje, npr. romb-okret (okret pri pojavi sekcije, globals.css).
export function Romb({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 10 10"
      className={`size-[0.7em] shrink-0 fill-accent ${className}`}
    >
      <path d="M5 0 10 5 5 10 0 5Z" />
    </svg>
  );
}
