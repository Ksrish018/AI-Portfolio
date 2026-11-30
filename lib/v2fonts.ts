import { Fraunces, IBM_Plex_Mono, Inter } from "next/font/google";

const serif = Fraunces({ subsets: ["latin"], axes: ["opsz"], variable: "--v2-serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--v2-sans", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--v2-mono", display: "swap" });

export const v2fonts = `${serif.variable} ${sans.variable} ${mono.variable}`;
