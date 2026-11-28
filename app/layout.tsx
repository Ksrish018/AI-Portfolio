import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const serif = Source_Serif_4({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-serif", display: "swap" });
const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Srish Kulkarni — Portfolio", template: "%s · Srish Kulkarni" },
  description: "Twelve software products, each built around one person's real problem. Eleven are live.",
  openGraph: {
    title: "Srish Kulkarni — Software built around one person's real problem",
    description: "Twelve software products for fund partners, a design studio, founders, a hiring manager, a demand planner and a growth lead. Eleven are live.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#faf8f3" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <div className="progress" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
