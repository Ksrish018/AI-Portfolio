import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, IBM_Plex_Mono, Jost } from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-bodoni", display: "swap" });
const jost = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-jost", display: "swap" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Srish Kulkarni — Atelier", template: "%s · Srish Kulkarni" },
  description: "Nine software products, each built around one person's real problem. Eight are live.",
  openGraph: {
    title: "Srish Kulkarni — Software, made to measure",
    description: "Nine software products, each built around one person's real problem. Eight are live.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#f1eadd" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${jost.variable} ${plex.variable}`}>
      <body>{children}</body>
    </html>
  );
}
