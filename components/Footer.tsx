import Link from "next/link";

export default function Footer() {
  return <footer className="border-t border-slate-200 bg-white">
    <div className="container-shell py-10">
      <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="font-[var(--font-manrope)] font-bold">Douglas Mo · Business Analyst</p>
          <p className="mt-2 max-w-2xl text-xs leading-5 text-slate-500">Portfolio data is synthetic, anonymised or reformatted. Prototypes and expected impact are labelled to avoid implying production implementation.</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 text-sm font-semibold text-slate-600">
          <Link href="/projects">Projects</Link><Link href="/toolkit">Toolkit</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
        </nav>
      </div>
      <p className="mt-8 border-t border-slate-200 pt-6 text-xs text-slate-400">© 2026 Douglas Mo. Business analysis connecting operations, finance and data.</p>
    </div>
  </footer>;
}
