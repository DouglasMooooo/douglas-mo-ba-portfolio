"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const links = [["Home", "/"], ["Projects", "/projects"], ["BA Toolkit", "/toolkit"], ["About", "/about"], ["Contact", "/contact"]];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-[#fbfcfa]/95 backdrop-blur">
      <div className="container-shell flex h-18 items-center justify-between py-4">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-sm font-extrabold text-white">DM</span>
          <span><strong className="block font-[var(--font-manrope)] text-sm">Douglas Mo</strong><span className="block text-xs text-slate-500">Business Analyst</span></span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {links.map(([label, href]) => <Link key={href} href={href} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${pathname === href || (href !== "/" && pathname.startsWith(href)) ? "bg-teal-50 text-teal-700" : "text-slate-600 hover:text-ink"}`}>{label}</Link>)}
        </nav>
        <button className="rounded-lg p-2 md:hidden" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}</button>
      </div>
      {open && <nav className="container-shell grid gap-1 border-t border-slate-200 py-3 md:hidden">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-semibold hover:bg-teal-50">{label}</Link>)}</nav>}
    </header>
  );
}
