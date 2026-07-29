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
        <span className="hidden border-b-2 border-[#e1b941] pb-1 text-xs font-bold text-slate-600 sm:inline">{study.projectType}</span>
      </div>
      <dl className="grid border-y border-slate-200 md:grid-cols-2 xl:grid-cols-4">
        {items.map(([label, value]) => <div key={label} className="border-b border-slate-200 py-5 md:px-5 md:odd:border-r xl:border-b-0 xl:border-r xl:first:pl-0 xl:last:border-r-0"><dt className="snapshot-label">{label}</dt><dd className="mt-2 text-sm leading-6 text-slate-800">{value}</dd></div>)}
      </dl>
    </div>
  </section>;
}
