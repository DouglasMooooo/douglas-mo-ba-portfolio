const toolkitSections = [
  ["sql-skills", "SQL Skills"],
  ["power-bi", "Power BI"],
  ["process-mapping", "Process Mapping"],
  ["requirements", "Requirements"],
  ["jira-agile", "Jira / Agile"],
  ["stakeholders", "Stakeholders"],
  ["deliverables", "Deliverables"],
];

export default function ToolkitNav({ mobile = false }: { mobile?: boolean }) {
  if (mobile) {
    return <nav aria-label="BA Toolkit sections" className="sticky top-[73px] z-30 border-y border-blue-100 bg-white/95 px-5 py-3 backdrop-blur lg:hidden"><div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto">{toolkitSections.map(([id,label],i)=><a key={id} href={`#${id}`} className="shrink-0 rounded-full bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700">{i+1}. {label}</a>)}</div></nav>;
  }

  return <aside className="hidden lg:block"><nav aria-label="BA Toolkit sections" className="sticky top-28 rounded-2xl border border-blue-100 bg-white p-4 shadow-soft"><p className="px-3 pb-3 text-xs font-bold uppercase tracking-[0.16em] text-blue-500">On this page</p><div className="grid gap-1">{toolkitSections.map(([id,label],i)=><a key={id} href={`#${id}`} className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"><span className="grid h-6 w-6 place-items-center rounded-lg bg-blue-50 text-[10px] font-extrabold text-blue-600 group-hover:bg-blue-100">{String(i+1).padStart(2,"0")}</span>{label}</a>)}</div></nav></aside>;
}
