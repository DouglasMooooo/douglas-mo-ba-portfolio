import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

const inter = DM_Sans({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  metadataBase: new URL("https://douglas-mo-ba-portfolio.vercel.app"),
  title: { default: "Douglas Mo | Business Analyst", template: "%s | Douglas Mo" },
  description: "Business Analyst connecting operations, finance and data through workflow improvement, reliable information, requirements and decision-ready reporting.",
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: "Douglas Mo · Business Analyst",
    title: "Douglas Mo | Business Analyst",
    description: "Connecting operations, finance and data through workflow improvement, reliable information and decision-ready reporting.",
    url: "https://douglas-mo-ba-portfolio.vercel.app",
    images: [{ url: "/douglas-mo-portfolio-og.png", width: 1728, height: 909, alt: "Douglas Mo — Business Analyst connecting operations, finance and data" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Douglas Mo | Business Analyst",
    description: "Connecting operations, finance and data.",
    images: ["/douglas-mo-portfolio-og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body id="top" className="font-[var(--font-inter)]">
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
