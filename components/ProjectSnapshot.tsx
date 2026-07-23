import type { CaseStudy } from "@/data/types";

type SnapshotStudy = Pick<CaseStudy, "problem" | "role" | "domain" | "tools" | "deliverables" | "outcomeLabel" | "impact" | "projectType" | "dataStatus">;

export default function ProjectSnapshot({ study }: { study: SnapshotStudy }) {
  const items = [
    ["Business problem", study.problem],
    ["My role", study.role],
    ["Industry / area", study.domain],
    ["Tools", study.tools.join(" · ")],
    ["Key deliverables", study.deliverables.join(" · ")],
    [study.outcomeLabel, study.impact.join(" · ")],
    ["Project type", study.projectType],
    ["Data status", study.dataStatus],
  ];
  return <section aria-labelledby="project-snapshot" className="border-b border-slate-200 bg-white">
    <div className="container-shell py-8 sm:py-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div><p className="eyebrow">Project snapshot</p><h2 id="project-snapshot" className="mt-2 font-[var(--font-manrope)] text-2xl font-bold">The case in one minute</h2></div>
        <span className="hidden rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 sm:inline">{study.projectType}</span>
      </div>
      <dl className="grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 md:grid-cols-2 xl:grid-cols-4">
        {items.map(([label, value]) => <div key={label} className="bg-white p-5"><dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">{label}</dt><dd className="mt-2 text-sm leading-6 text-slate-800">{value}</dd></div>)}
      </dl>
    </div>
  </section>;
}
