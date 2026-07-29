interface DashboardPageCardProps {
  number: string;
  title: string;
  question: string;
  kpis: string[];
  views: string[];
  filters?: string[];
  action: string;
}

export default function DashboardPageCard({ number, title, question, kpis, views, filters = [], action }: DashboardPageCardProps) {
  return <article className="overflow-hidden border-t border-slate-300 bg-white">
    <div className="border-b border-slate-200 bg-ink p-6 text-white">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-300">Dashboard page {number}</p>
      <h3 className="mt-3 font-[var(--font-manrope)] text-2xl font-bold">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-300">{question}</p>
    </div>
    <div className="p-6">
      <p className="snapshot-label">Key measures</p>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">{kpis.map(item => <span key={item} className="border-b border-teal-300 pb-1 text-xs font-bold text-teal-900">{item}</span>)}</div>
      <p className="mt-6 snapshot-label">Analysis views</p>
      <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">{views.map(item => <li key={item} className="border-t border-slate-200 py-2 text-sm text-slate-700">{item}</li>)}</ul>
      {filters.length > 0 && <><p className="mt-6 snapshot-label">Filter context</p><p className="mt-2 text-sm leading-6 text-slate-600">{filters.join(" · ")}</p></>}
      <div className="mt-6 border-l-4 border-teal-700 bg-slate-50 p-4"><p className="snapshot-label">Decision supported</p><p className="mt-2 text-sm font-semibold leading-6 text-slate-800">{action}</p></div>
    </div>
  </article>;
}
