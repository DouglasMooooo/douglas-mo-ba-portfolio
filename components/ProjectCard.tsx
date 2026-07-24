import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import type { ProjectSummary } from "@/data/projects";

export default function ProjectCard({ project, featured = false }: { project: ProjectSummary; featured?: boolean }) {
  const emphasised = featured || project.prominent;
  return <article className={`group flex h-full flex-col rounded-2xl border bg-white ${emphasised ? "border-teal-300 p-7 shadow-soft sm:p-9" : "border-slate-200 p-6"}`}>
    <div className="flex items-center justify-between gap-4"><span className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{project.domain}</span>{featured ? <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">BA Flagship</span> : project.label ? <span className="rounded-full bg-yellow-50 px-3 py-1 text-xs font-bold text-yellow-900">{project.label}</span> : null}</div>
    <h3 className={`mt-4 font-[var(--font-manrope)] font-bold leading-tight ${emphasised ? "text-3xl" : "text-xl"}`}>{project.title}</h3>
    <p className="mt-4 text-sm leading-6 text-slate-600">{project.problem}</p>
    <dl className={`mt-6 grid gap-5 ${emphasised ? "sm:grid-cols-2" : ""}`}><div><dt className="snapshot-label">My role</dt><dd className="mt-2 text-sm text-slate-700">{project.role}</dd></div><div><dt className="snapshot-label">Result</dt><dd className="mt-2 text-sm leading-6 text-slate-700">{project.outcome}</dd></div></dl>
    <div className="mt-6 flex flex-wrap gap-2">{project.skills.map(skill => <span key={skill} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{skill}</span>)}</div>
    <Link href={project.href} className="mt-7 inline-flex items-center text-sm font-bold text-teal-700 group-hover:text-teal-900">View case study <ArrowRightIcon className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
  </article>;
}
