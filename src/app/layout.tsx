import type { Metadata } from "next";
import { Archivo, Commissioner, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-archivo",
});

const commissioner = Commissioner({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-commissioner",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-source-code-pro",
});

export const metadata: Metadata = {
  title: "ABAFCO — Select Your Region",
  description:
    "Trusted EPC procurement and workforce mobilization across Saudi Arabia, Iraq, and the United Arab Emirates.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${commissioner.variable} ${sourceCodePro.variable}`}
    >
      <body
        className="min-h-svh bg-background text-foreground antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
