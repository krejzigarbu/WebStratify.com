import type { Metadata } from "next";
import { fontVariables } from "../fonts";
import { JsOznaka } from "@/components/JsOznaka";
import { en } from "@/content/en";
import { metapodaciLayouta } from "@/lib/metapodaci";
import "../globals.css";

export const metadata: Metadata = metapodaciLayouta;

// Root layout engleske verzije (ADR 0002): `lang` je tačan već u serverskom HTML-u.
// data-scroll-behavior: Next.js gasi glatko skrolovanje (globals.css) pri navigaciji ruterom.
export default function EngleskiLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={en.jezik} className={`${fontVariables} h-full antialiased`} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <JsOznaka />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
