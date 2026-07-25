import { PhotoIcon } from "@heroicons/react/24/outline";

export default function EvidencePlaceholder({ title, description }: { title: string; description: string }) {
  return <article className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6">
    <PhotoIcon className="h-6 w-6 text-slate-400" aria-hidden="true" />
    <h3 className="mt-4 font-bold text-slate-800">{title}</h3>
    <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    <span className="mt-5 inline-flex rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-500 ring-1 ring-slate-200">Real Power BI screenshot to be added</span>
  </article>;
}
