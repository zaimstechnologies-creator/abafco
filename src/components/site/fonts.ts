import { Inter, Manrope } from "next/font/google";

/** Regional-site fonts: Manrope for headings, Inter for text. Arabic uses the root layout's IBM Plex Sans Arabic. */
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const siteFonts = `${manrope.variable} ${inter.variable}`;
