import Link from "next/link";
import DisclaimerBanner from "./DisclaimerBanner";

export default function Footer() {
  return <footer className="border-t border-slate-200 bg-white"><div className="container-shell py-10"><DisclaimerBanner compact /><div className="mt-8 flex flex-col gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between"><p>© 2026 Douglas Mo. Built to show the work behind the insight.</p><div className="flex gap-5"><Link href="/projects">Projects</Link><Link href="/toolkit">Toolkit</Link><Link href="/contact">Contact</Link></div></div></div></footer>;
}
