import localFont from "next/font/local";

// Lokalni brend fontovi (licence: OFL fajlovi u ovom folderu).
// Deljeni modul, da bi ih koristili i srpski i engleski root layout.

export const dmSans = localFont({
  src: [
    { path: "./DMSans_400Regular.ttf", weight: "400", style: "normal" },
    { path: "./DMSans_700Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

export const spaceGrotesk = localFont({
  src: [{ path: "./SpaceGrotesk_700Bold.ttf", weight: "700", style: "normal" }],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const fontVariables = `${dmSans.variable} ${spaceGrotesk.variable}`;
