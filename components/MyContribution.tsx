import { CheckIcon } from "@heroicons/react/24/outline";

export default function MyContribution({ items }: { items: string[] }) {
  return <section aria-labelledby="my-contribution" className="rounded-2xl border border-teal-200 bg-teal-50 p-6 sm:p-8">
    <p className="eyebrow">My contribution</p>
    <h2 id="my-contribution" className="mt-2 font-[var(--font-manrope)] text-2xl font-bold">What I was responsible for</h2>
    <ul className="mt-6 grid gap-4 md:grid-cols-2">{items.map(item => <li key={item} className="flex gap-3 text-sm leading-6 text-teal-950"><CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />{item}</li>)}</ul>
  </section>;
}
