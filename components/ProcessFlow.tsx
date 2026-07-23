import { ArrowRightIcon } from "@heroicons/react/24/outline";

export default function ProcessFlow({ steps, label = "Step" }: { steps: string[]; label?: string }) {
  return <ol className="grid gap-3 lg:grid-cols-4">
    {steps.map((step,index) => <li key={step} className="relative rounded-xl border border-slate-200 bg-white p-5">
      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-teal-700">{label} {String(index + 1).padStart(2,"0")}</span>
      <p className="mt-2 text-sm font-bold leading-6 text-slate-800">{step}</p>
      {index < steps.length - 1 && <ArrowRightIcon aria-hidden="true" className="absolute -right-4 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-slate-300 lg:block" />}
    </li>)}
  </ol>;
}
