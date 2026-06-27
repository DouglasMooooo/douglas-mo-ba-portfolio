export default function KPIBlock({ label, value, context, tone = "teal" }: { label: string; value: string; context?: string; tone?: "teal" | "blue" | "amber" | "violet" }) {
  const tones = { teal: "bg-teal-50 text-teal-700", blue: "bg-blue-50 text-blue-700", amber: "bg-amber-50 text-amber-700", violet: "bg-violet-50 text-violet-700" };
  return <div className="rounded-xl border border-slate-200 bg-white p-5"><div className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-bold ${tones[tone]}`}>{label}</div><p className="mt-3 font-[var(--font-manrope)] text-2xl font-extrabold tracking-tight">{value}</p>{context && <p className="mt-1 text-xs text-slate-500">{context}</p>}</div>;
}
