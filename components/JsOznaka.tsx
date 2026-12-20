"use client";

// Oznaka da JavaScript radi: data-js na <html>, postavljena inline skriptom u <head>,
// pre prvog iscrtavanja (vodič „Preventing flash before hydration” u Next.js
// dokumentaciji). Tek uz nju važi skriveno početno stanje animacija (globals.css),
// pa bez JS-a sav sadržaj ostaje vidljiv.
// <html> koji je koristi mora imati suppressHydrationWarning: skripta menja njegov
// atribut pre hidracije.
// Po istom vodiču: na klijentu je type="text/plain", da React u razvoju ne upozorava
// na <script> (suppressHydrationWarning pokriva razliku u type). Strict Mode u razvoju
// briše data-js sa <html>; ponovo ga postavlja PojavaSekcije.
export function JsOznaka() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: `document.documentElement.setAttribute("data-js","")` }}
    />
  );
}
