export default function EvidenceAccordion({ title, summary, children, open = false }: { title: string; summary: string; children: React.ReactNode; open?: boolean }) {
  return <details open={open} className="group rounded-2xl border border-slate-200 bg-white">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-600 sm:px-6">
      <span><span className="block font-bold text-ink">{title}</span><span className="mt-1 block text-sm leading-6 text-slate-500">{summary}</span></span>
      <span aria-hidden="true" className="text-xl text-slate-400 transition group-open:rotate-45">+</span>
    </summary>
    <div className="border-t border-slate-200 p-5 sm:p-6">{children}</div>
  </details>;
}
