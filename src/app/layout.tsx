import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat_Brush, Gloock } from "next/font/google";
import "./globals.css";

// Headlines + text: one variable family, squeezed with the width axis for the big uppercase lines.
const display = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth", "opsz"],
  variable: "--nf-display",
  display: "swap",
});

// Handwritten notes, like the ones scribbled on their counter.
const hand = Caveat_Brush({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--nf-hand",
  display: "swap",
  preload: false,
});

// Only for the BC monogram: their logo is a high-contrast serif.
const logo = Gloock({
  subsets: ["latin"],
  weight: "400",
  variable: "--nf-logo",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "BlackCoffee Pucioasa · Cafenea pe Bulevardul Gării 3",
  description:
    "Cafenea pe Bulevardul Gării 3 din Pucioasa. Cafea din boabe etiopiene, frappé cu caramel, terasă sub castan. Sună: 0721 341 840.",
};

export const viewport: Viewport = {
  themeColor: "#2b2826",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ro" className={`${display.variable} ${hand.variable} ${logo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
