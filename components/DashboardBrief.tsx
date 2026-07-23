import type { DashboardContext } from "@/data/types";

export default function DashboardBrief({ context }: { context: DashboardContext }) {
  const items = [
    ["Business question", context.businessQuestion],
    ["Data source", context.dataSource],
    ["Filters", context.filters.join(" · ")],
    ["Intended audience", context.audience],
    ["Decision supported", context.decision],
  ];
  return <dl className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-2 lg:grid-cols-5">
    {items.map(([label,value]) => <div key={label}><dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">{label}</dt><dd className="mt-2 text-sm leading-6 text-slate-700">{value}</dd></div>)}
  </dl>;
}
