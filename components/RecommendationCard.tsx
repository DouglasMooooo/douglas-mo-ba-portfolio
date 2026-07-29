import { CheckCircleIcon } from "@heroicons/react/24/outline";

export default function RecommendationCard({ title, text, impact }: { title: string; text: string; impact?: string }) {
  return <article className="border-t border-teal-600 py-5">
    <CheckCircleIcon className="h-6 w-6 text-teal-600" />
    <h3 className="mt-4 font-bold">{title}</h3>
    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
    {impact && <p className="mt-4 border-l-2 border-teal-600 pl-3 text-xs font-bold leading-5 text-teal-800">Expected impact · {impact}</p>}
  </article>;
}
