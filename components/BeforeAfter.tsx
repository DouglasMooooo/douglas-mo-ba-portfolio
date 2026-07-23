export default function BeforeAfter({ before, after, beforeTitle = "Before", afterTitle = "After" }: { before: string[]; after: string[]; beforeTitle?: string; afterTitle?: string }) {
  return <div className="grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 lg:grid-cols-2">
    {[{title:beforeTitle,items:before,tone:"text-rose-700"},{title:afterTitle,items:after,tone:"text-teal-700"}].map(column => <article key={column.title} className="bg-white p-6 sm:p-8"><h3 className={`text-sm font-bold uppercase tracking-[0.14em] ${column.tone}`}>{column.title}</h3><ul className="mt-5 space-y-3">{column.items.map(item => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700"><span aria-hidden="true" className={column.tone}>—</span>{item}</li>)}</ul></article>)}
  </div>;
}
