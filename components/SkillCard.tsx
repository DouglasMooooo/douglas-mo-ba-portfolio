import type { ComponentType, SVGProps } from "react";

export default function SkillCard({ icon: Icon, title, items }: { icon: ComponentType<SVGProps<SVGSVGElement>>; title: string; items: string[] }) {
  return <article className="card p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50"><Icon className="h-6 w-6 text-teal-700" /></span><h3 className="mt-5 font-[var(--font-manrope)] text-lg font-extrabold">{title}</h3><ul className="mt-3 space-y-2 text-sm text-slate-600">{items.map(item => <li key={item} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-teal-500" />{item}</li>)}</ul></article>;
}
