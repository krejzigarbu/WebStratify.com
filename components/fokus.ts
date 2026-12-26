// Fokus je isti za sve elemente na tamnoj podlozi (zaglavlje, podnožje, linkovi u tamnim sekcijama):
// narandžasti okvir, 5,3:1 na olive-deep.
// Zaseban modul da ga dele serverske (Zaglavlje, Podnozje) i klijentske (MobilniMeni, PrekidacJezika) komponente.
export const okvirFokusa =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
// Isti okvir uz podrazumevano blago zaobljenje; elementi sa svojim oblikom (pilula) koriste okvirFokusa.
export const fokus = `rounded-sm ${okvirFokusa}`;
