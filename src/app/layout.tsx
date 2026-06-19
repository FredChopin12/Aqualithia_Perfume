import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AQUALITHIA | Luxury Perfume Inspired by Dreamlike Islands",
  description:
    "Discover AQUALITHIA, a premium perfume collection inspired by mystical islands, fresh forests, warm woods, soft clouds, and elegant fragrance storytelling.",
  keywords: [
    "AQUALITHIA",
    "luxury perfume",
    "premium perfume",
    "parfum aesthetic",
    "parfum premium",
    "parfum fresh",
    "parfum woody",
    "parfum vanilla musk",
    "island perfume",
    "fragrance collection",
  ],
  openGraph: {
    title: "AQUALITHIA | Luxury Perfume Inspired by Dreamlike Islands",
    description:
      "Discover AQUALITHIA, a premium perfume collection inspired by mystical islands, fresh forests, warm woods, soft clouds, and elegant fragrance storytelling.",
    type: "website",
    locale: "en_US",
    siteName: "AQUALITHIA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-pearl text-navy">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
