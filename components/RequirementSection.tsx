export interface RequirementGroup { title: string; items: string[] }
export default function RequirementSection({ groups }: { groups: RequirementGroup[] }) {
  return <div className="grid gap-4 lg:grid-cols-3">{groups.map((group, i) => <article key={group.title} className="rounded-2xl border border-slate-200 bg-white p-5"><span className="font-mono text-xs font-bold text-teal-700">REQ-0{i + 1}</span><h3 className="mt-2 font-[var(--font-manrope)] text-lg font-extrabold">{group.title}</h3><ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">{group.items.map(item => <li key={item} className="flex gap-2"><span className="text-teal-600">◆</span>{item}</li>)}</ul></article>)}</div>;
}
