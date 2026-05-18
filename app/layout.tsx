import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "@/styles/globals.css";

const headingFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-heading",
  display: "swap"
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Creatus Technologies | 3D Scan-to-CAD & Reverse Engineering NSW",
  description:
    "High-accuracy reverse engineering, 3D scanning, and STL to STEP/IGES conversion for manufacturing, mining, and automotive teams in NSW."
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en-AU" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
