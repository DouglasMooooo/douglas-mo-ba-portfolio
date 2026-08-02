import Link from "next/link";
import { ArrowRightIcon, ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import type { ProjectSummary } from "@/data/projects";

export default function ProjectCard({ project, featured = false }: { project: ProjectSummary; featured?: boolean }) {
  const emphasised = featured || project.prominent;
  return <article className={`group flex h-full flex-col border-t bg-white py-7 ${emphasised ? "border-teal-600 sm:py-9" : "border-slate-300"}`}>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <span className="snapshot-label">{project.domain}</span>
      {featured ? <span className="text-xs font-bold text-teal-700">Business Systems / BA</span> : project.label ? <span className="text-xs font-bold text-teal-700">{project.label}</span> : null}
    </div>
    <h3 className={`mt-4 font-[var(--font-manrope)] font-bold leading-tight ${emphasised ? "text-3xl" : "text-xl"}`}>{project.title}</h3>
    <p className="mt-4 text-sm leading-6 text-slate-600">{project.problem}</p>
    <dl className={`mt-6 grid gap-5 border-y border-slate-200 py-5 ${emphasised ? "sm:grid-cols-2" : ""}`}>
      <div><dt className="snapshot-label">My role</dt><dd className="mt-2 text-sm text-slate-700">{project.role}</dd></div>
      <div><dt className="snapshot-label">Outcome</dt><dd className="mt-2 text-sm leading-6 text-slate-700">{project.outcome}</dd></div>
    </dl>
    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">{project.skills.map(skill => <span key={skill} className="text-xs font-semibold text-slate-600">• {skill}</span>)}</div>
    <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
      <Link href={project.href} className="rule-link w-fit">View case study <ArrowRightIcon className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
      {project.liveHref && <a href={project.liveHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-bold text-teal-700 hover:text-ink">Live prototype <ArrowTopRightOnSquareIcon className="ml-1.5 h-4 w-4" /></a>}
      {project.repoHref && <a href={project.repoHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-bold text-slate-600 hover:text-ink">GitHub <ArrowTopRightOnSquareIcon className="ml-1.5 h-4 w-4" /></a>}
    </div>
  </article>;
}
