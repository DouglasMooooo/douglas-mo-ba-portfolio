import { ArrowUpIcon } from "@heroicons/react/24/outline";

export default function BackToTop() {
  return <a href="#top" aria-label="Back to top" className="fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-full border border-slate-300 bg-white/95 text-slate-700 shadow-lg transition hover:border-teal-700 hover:text-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-600"><ArrowUpIcon className="h-4 w-4" /></a>;
}
