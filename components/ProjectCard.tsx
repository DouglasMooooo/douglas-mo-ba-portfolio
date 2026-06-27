import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import type { ProjectSummary } from "@/data/projects";

export default function ProjectCard({ project, index }: { project: ProjectSummary; index: number }) {
  return <article className="card group flex h-full flex-col overflow-hidden"><div className={`h-2 ${["bg-teal-600", "bg-blue-600", "bg-amber-500", "bg-violet-600"][index % 4]}`} /><div className="flex flex-1 flex-col p-6 sm:p-7"><div className="flex items-center justify-between"><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{project.domain}</span><span className="font-mono text-xs text-slate-400">0{index + 1}</span></div><h3 className="mt-5 font-[var(--font-manrope)] text-xl font-extrabold leading-tight">{project.title}</h3><p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{project.problem}</p><div className="mt-5 flex flex-wrap gap-2">{project.tools.slice(0, 3).map(tool => <span key={tool} className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-500">{tool}</span>)}</div><Link href={project.href} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-teal-700">View case study <ArrowUpRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link></div></article>;
}
