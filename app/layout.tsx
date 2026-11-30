import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const serif = Source_Serif_4({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-serif", display: "swap" });
const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Srish Kulkarni — Portfolio", template: "%s · Srish Kulkarni" },
  description: "Thirteen software products, each built around one person's real problem. All are live.",
  openGraph: {
    title: "Srish Kulkarni — Software built around one person's real problem",
    description: "Thirteen software products for fund partners, a design studio, founders, a hiring manager, a demand planner, a growth lead and an events agency. All are live.",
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
