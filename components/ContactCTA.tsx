import Link from "next/link";
import ResumeCTA from "./ResumeCTA";

export default function ContactCTA() {
  return <section className="border-t border-slate-200 bg-ink text-white"><div className="container-shell grid gap-6 py-12 md:grid-cols-[1fr_auto] md:items-center"><div><p className="eyebrow text-teal-300">Open to analyst opportunities</p><h2 className="mt-2 max-w-2xl font-[var(--font-manrope)] text-2xl font-bold">Looking for a BA who can connect process, controls and reporting?</h2></div><div className="flex flex-wrap gap-3"><Link href="/contact" className="button-primary bg-white text-ink hover:bg-slate-100">Contact me</Link><ResumeCTA inverse /></div></div></section>;
}
