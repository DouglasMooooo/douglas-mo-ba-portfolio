export default function DaxMeasure({ title, purpose, code }: { title: string; purpose: string; code: string }) {
  return <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
    <div className="border-b border-slate-200 px-5 py-4">
      <p className="snapshot-label">DAX measure</p>
      <h3 className="mt-2 font-bold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{purpose}</p>
    </div>
    <pre className="overflow-x-auto bg-ink p-5 text-sm leading-6 text-slate-200" tabIndex={0} aria-label={`${title} DAX formula`}><code>{code}</code></pre>
  </article>;
}
