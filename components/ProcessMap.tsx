import { ArrowRightIcon } from "@heroicons/react/24/solid";

function Flow({ items, future }: { items: string[]; future?: boolean }) {
  return <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">{items.map((item, i) => <div key={item} className="contents"><div className={`flex min-h-16 flex-1 items-center justify-center rounded-xl border p-3 text-center text-xs font-bold ${future ? "border-teal-200 bg-teal-50 text-teal-900" : "border-slate-200 bg-white text-slate-600"}`}>{item}</div>{i < items.length - 1 && <ArrowRightIcon className={`mx-auto h-4 w-4 rotate-90 shrink-0 lg:rotate-0 ${future ? "text-teal-600" : "text-slate-400"}`} />}</div>)}</div>;
}

export default function ProcessMap({ asIs, toBe }: { asIs: string[]; toBe: string[] }) {
  return <div className="grid gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7"><div><p className="eyebrow text-slate-500">As-Is · Current state</p><div className="mt-3"><Flow items={asIs} /></div></div><div className="border-t border-slate-200 pt-6"><p className="eyebrow">To-Be · Future state</p><div className="mt-3"><Flow items={toBe} future /></div></div></div>;
}
