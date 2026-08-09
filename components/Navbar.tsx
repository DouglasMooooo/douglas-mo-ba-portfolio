"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bars3Icon, DocumentArrowDownIcon, XMarkIcon } from "@heroicons/react/24/outline";

const links = [["Home", "/"], ["Projects", "/projects"], ["Toolkit", "/toolkit"], ["About", "/about"], ["Contact", "/contact"]];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-shell flex h-[76px] items-center justify-between">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-md bg-ink text-sm font-extrabold text-white">DM</span>
          <span>
            <strong className="block font-[var(--font-manrope)] text-[15px]">Douglas Mo</strong>
            <span className="block text-xs text-slate-500">Business Analyst · Sydney</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {links.map(([label, href]) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(href));
            return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`border-b-2 py-2 text-sm font-semibold transition ${active ? "border-teal-600 text-ink" : "border-transparent text-slate-600 hover:border-slate-300 hover:text-ink"}`}>{label}</Link>;
          })}
          <a href="/Douglas-Mo-Resume.pdf" download className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800">
            <DocumentArrowDownIcon className="h-4 w-4" />
            Resume
          </a>
        </nav>
        <button className="rounded-md p-2 md:hidden" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </div>
      {open && <nav className="container-shell grid border-t border-slate-200 py-3 md:hidden">
        {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="border-b border-slate-100 px-1 py-3 text-sm font-semibold hover:text-teal-700">{label}</Link>)}
        <a href="/Douglas-Mo-Resume.pdf" download className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-teal-700"><DocumentArrowDownIcon className="h-5 w-5" />Download Resume</a>
      </nav>}
    </header>
  );
}
