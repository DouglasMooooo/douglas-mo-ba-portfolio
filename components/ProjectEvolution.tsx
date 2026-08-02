import { ArrowRightIcon } from "@heroicons/react/24/outline";

export default function ProjectEvolution({ items }: { items: { title: string; text: string }[] }) {
  return <ol className="grid gap-3 lg:grid-cols-3 xl:grid-cols-6">
    {items.map((item, index) => <li key={item.title} className="relative border-t-2 border-teal-600 bg-white px-1 py-5">
      <span className="font-mono text-xs font-bold text-teal-700">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="mt-3 text-sm font-bold leading-5">{item.title}</h3>
      <p className="mt-2 text-xs leading-5 text-slate-600">{item.text}</p>
      {index < items.length - 1 && <ArrowRightIcon aria-hidden="true" className="absolute -right-4 top-7 z-10 hidden h-4 w-4 text-slate-300 xl:block" />}
    </li>)}
  </ol>;
}
