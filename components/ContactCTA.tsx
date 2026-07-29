import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import ResumeCTA from "./ResumeCTA";

export default function ContactCTA() {
  return <section className="border-y border-slate-200 bg-sand">
    <div className="container-shell grid gap-6 py-12 md:grid-cols-[1fr_auto] md:items-center">
      <div>
        <p className="eyebrow">Open to analyst opportunities</p>
        <h2 className="mt-3 max-w-2xl font-[var(--font-manrope)] text-2xl font-bold">Looking for a BA who can connect process, controls and reporting?</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">Sydney-based · Temporary Graduate visa (subclass 485)</p>
      </div>
      <div className="flex flex-wrap gap-3"><Link href="/contact" className="button-primary">Contact me <ArrowRightIcon className="ml-2 h-4 w-4" /></Link><ResumeCTA /></div>
    </div>
  </section>;
}
