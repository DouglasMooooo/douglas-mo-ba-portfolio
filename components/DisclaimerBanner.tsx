import { BeakerIcon } from "@heroicons/react/24/outline";

export const disclaimer = "All datasets in this portfolio are synthetic and created for demonstration purposes only. They are designed to demonstrate business analysis methods, SQL logic, dashboard design, process mapping, requirements documentation, and Jira-style delivery thinking.";

export default function DisclaimerBanner({ compact = false }: { compact?: boolean }) {
  return <aside className={`rounded-2xl border border-teal-100 bg-teal-50 ${compact ? "p-4" : "p-6 sm:p-7"}`}><div className="flex gap-4"><BeakerIcon className="mt-0.5 h-6 w-6 shrink-0 text-teal-700" /><div><p className="font-bold text-teal-900">Synthetic data, practical analysis</p><p className={`mt-1 leading-6 text-teal-900/80 ${compact ? "text-xs" : "text-sm"}`}>{disclaimer}</p></div></div></aside>;
}
