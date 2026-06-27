import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = DM_Sans({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: { default: "Douglas Mo | Business Analyst Portfolio", template: "%s | Douglas Mo" },
  description: "Business analysis portfolio covering SQL, dashboards, process mapping, requirements, Jira-style delivery, and business recommendations.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="font-[var(--font-inter)]">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
