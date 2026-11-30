import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const serif = Source_Serif_4({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-serif", display: "swap" });
const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Srish Kulkarni · AI Products Portfolio", template: "%s · Srish Kulkarni" },
  description: "Thirteen live AI products with measured outcomes: venture, sales, supply, events and content.",
  openGraph: {
    title: "Srish Kulkarni · I turn messy operations into AI products people can trust",
    description: "Thirteen live products, each with the problem, the logic, the decisions and the measured results.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0c1b33" };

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
