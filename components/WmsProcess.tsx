import { ArrowRightIcon } from "@heroicons/react/24/outline";
import type { ProcessKind, WmsWorkflow } from "@/data/wmsContent";

const styles: Record<ProcessKind, { label: string; classes: string }> = {
  manual: { label: "Repeated manual work", classes: "border-red-300 bg-red-50 text-red-950" },
  human: { label: "Necessary human action", classes: "border-orange-300 bg-orange-50 text-orange-950" },
  automation: { label: "System automation", classes: "border-emerald-300 bg-emerald-50 text-emerald-950" },
  system: { label: "ERP / WMS data flow", classes: "border-blue-300 bg-blue-50 text-blue-950" },
};

export function ProcessLegend() {
  return <ul aria-label="Process colour legend" className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-600">
    {(Object.entries(styles) as [ProcessKind, (typeof styles)[ProcessKind]][]).map(([kind, item]) => <li key={kind} className="flex items-center gap-2"><span aria-hidden="true" className={`h-3 w-3 rounded-sm border ${item.classes}`} />{item.label}</li>)}
  </ul>;
}

export function ColouredProcessFlow({ workflow }: { workflow: WmsWorkflow }) {
  return <article className="border-t-2 border-slate-300 pt-5">
    <h3 className="font-[var(--font-manrope)] text-xl font-bold">{workflow.title}</h3>
    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{workflow.description}</p>
    <ol className="mt-5 grid gap-3 sm:grid-cols-2">
      {workflow.steps.map((step, index) => <li key={`${workflow.title}-${step.title}`} className={`relative min-h-28 rounded-xl border p-4 ${styles[step.kind].classes}`}>
        <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] opacity-70">{styles[step.kind].label}</span>
        <p className="mt-2 text-sm font-bold leading-6">{step.title}</p>
        {step.detail && <p className="mt-1 text-xs leading-5 opacity-80">{step.detail}</p>}
        {index < workflow.steps.length - 1 && <ArrowRightIcon aria-hidden="true" className="absolute -bottom-5 left-1/2 z-10 h-4 w-4 -translate-x-1/2 rotate-90 text-slate-400 sm:-right-5 sm:bottom-auto sm:left-auto sm:top-1/2 sm:-translate-y-1/2 sm:translate-x-0 sm:rotate-0" />}
      </li>)}
    </ol>
  </article>;
}

export function WorkflowComparison({ before, after }: { before: WmsWorkflow; after: WmsWorkflow }) {
  return <div>
    <div className="rounded-xl border border-slate-200 bg-white p-4"><ProcessLegend /></div>
    <div className="mt-7 grid gap-10 xl:grid-cols-2"><ColouredProcessFlow workflow={before} /><ColouredProcessFlow workflow={after} /></div>
  </div>;
}
