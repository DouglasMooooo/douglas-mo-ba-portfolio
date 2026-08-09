import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRightIcon,
  ArrowsRightLeftIcon,
  BriefcaseIcon,
  CalculatorIcon,
  CheckBadgeIcon,
  CircleStackIcon,
  ClipboardDocumentListIcon,
  DocumentArrowDownIcon,
  FunnelIcon,
  IdentificationIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  PresentationChartLineIcon,
  TableCellsIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import ContactCTA from "@/components/ContactCTA";

export const metadata: Metadata = {
  title: { absolute: "Douglas Mo | Business Analyst Portfolio" },
  description: "Business Analyst portfolio showcasing business systems, process improvement, warehouse operations, Power BI, SQL, UAT and commercial analytics projects.",
};

const deliverySteps = [
  { label: "Understand", text: "Frame the problem", icon: MagnifyingGlassIcon },
  { label: "Analyse", text: "Structure evidence", icon: TableCellsIcon },
  { label: "Design", text: "Define the response", icon: ClipboardDocumentListIcon },
  { label: "Validate", text: "Test the logic", icon: CheckBadgeIcon },
  { label: "Support action", text: "Enable decisions", icon: UserGroupIcon },
];

const wmsEvidence = [
  { label: "Process redesign", text: "AS-IS analysis and target-state workflows", icon: ArrowsRightLeftIcon },
  { label: "Inventory controls", text: "Physical, Frozen, Available and ledger rules", icon: CircleStackIcon },
  { label: "Requirements", text: "Business rules, stories and acceptance criteria", icon: ClipboardDocumentListIcon },
  { label: "Working prototype", text: "Browser-based workflows and UAT evidence", icon: CheckBadgeIcon },
];

const powerBiEvidence = [
  { label: "Power Query", text: "Repeatable transformation controls", icon: FunnelIcon },
  { label: "Data model", text: "Star schema and relationships", icon: CircleStackIcon },
  { label: "DAX", text: "Governed measures and variance", icon: CalculatorIcon },
  { label: "Decision views", text: "Exceptions and drill-through", icon: PresentationChartLineIcon },
];

function EvidenceGrid({ items }: { items: typeof wmsEvidence }) {
  return <div className="grid border-t border-slate-200 sm:grid-cols-2 xl:grid-cols-4">
    {items.map(item => {
      const Icon = item.icon;
      return <div key={item.label} className="border-b border-slate-200 py-5 sm:px-5 sm:first:pl-0 xl:border-b-0 xl:border-r xl:last:border-r-0">
        <Icon className="h-6 w-6 text-teal-700" aria-hidden="true" />
        <p className="mt-3 text-sm font-bold">{item.label}</p>
        <p className="mt-1 text-xs leading-5 text-slate-500">{item.text}</p>
      </div>;
    })}
  </div>;
}

export default function Home() {
  return <>
    <section className="border-b border-slate-200 bg-white">
      <div className="container-shell grid gap-12 py-14 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:py-12">
        <div>
          <p className="eyebrow">Business Analyst · Sydney</p>
          <h1 className="mt-4 font-[var(--font-manrope)] text-5xl font-bold tracking-[-0.045em] text-ink sm:text-6xl">Douglas Mo</h1>
          <p className="mt-4 max-w-xl font-[var(--font-manrope)] text-2xl font-semibold leading-tight text-teal-700 sm:text-3xl">Connecting operations, finance and data.</p>
          <div className="mt-5 h-1 w-14 bg-[#e1b941]" aria-hidden="true" />
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">I translate fragmented workflows and operational data into clear requirements, controlled processes, reliable information and decision-ready reporting.</p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a href="/Douglas-Mo-Resume.pdf" download className="button-primary"><DocumentArrowDownIcon className="mr-2 h-5 w-5" />Download Resume</a>
            <Link href="/projects" className="rule-link">Explore case studies <ArrowRightIcon className="ml-2 h-4 w-4" /></Link>
          </div>
        </div>

        <div>
          <p className="snapshot-label text-ink">From problem to decision</p>
          <ol className="mt-6 grid gap-3 sm:grid-cols-5">
            {deliverySteps.map((step, index) => {
              const Icon = step.icon;
              return <li key={step.label} className="relative border-l border-slate-200 py-2 pl-4 sm:border-l-0 sm:border-t sm:px-2 sm:pt-5">
                <span className="absolute -left-[5px] top-4 h-2.5 w-2.5 rounded-full border-2 border-white bg-teal-600 sm:-top-[5px] sm:left-2" aria-hidden="true" />
                <Icon className="h-7 w-7 text-ink" aria-hidden="true" />
                <p className="mt-3 text-sm font-bold">{index + 1}. {step.label}</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">{step.text}</p>
              </li>;
            })}
          </ol>
        </div>
      </div>
    </section>

    <section className="bg-white">
      <div className="container-shell">
        <div className="grid border-b border-slate-200 py-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12 lg:py-12">
          <div className="pb-8 lg:border-r lg:border-slate-200 lg:pb-0 lg:pr-12">
            <p className="eyebrow">01 · Business Systems / BA</p>
            <h2 className="mt-4 max-w-xl font-[var(--font-manrope)] text-3xl font-bold leading-tight">Lightweight WMS & Aftersales Inventory Control</h2>
            <p className="mt-4 max-w-xl text-sm font-semibold text-teal-800">My role: Business Analyst &amp; Prototype Product Owner</p>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">Designed target-state workflows, requirements, transaction controls, inventory logic, exception management, UAT and a working browser-based WMS prototype.</p>
            <Link href="/projects/excel-warehouse-control" className="rule-link mt-6">View case study <ArrowRightIcon className="ml-2 h-4 w-4" /></Link>
          </div>
          <div className="lg:pl-1">
            <p className="snapshot-label text-ink">Evidence you can inspect</p>
            <div className="mt-4"><EvidenceGrid items={wmsEvidence} /></div>
          </div>
        </div>

        <div className="grid border-b border-slate-200 py-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12 lg:py-12">
          <div className="pb-8 lg:border-r lg:border-slate-200 lg:pb-0 lg:pr-12">
            <p className="eyebrow">02 · Power BI / Analytics</p>
            <h2 className="mt-4 max-w-xl font-[var(--font-manrope)] text-3xl font-bold leading-tight">Commercial Performance & Revenue Risk Dashboard</h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600">A Power BI report-design case connecting transformation logic, governed measures, commercial exceptions and management action using synthetic data. Dashboard visuals are explicitly presented as concepts until genuine PBIX screenshots are available.</p>
            <Link href="/projects/commercial-performance-power-bi" className="rule-link mt-6">View case study <ArrowRightIcon className="ml-2 h-4 w-4" /></Link>
          </div>
          <div className="lg:pl-1">
            <p className="snapshot-label text-ink">Evidence you can inspect</p>
            <div className="mt-4"><EvidenceGrid items={powerBiEvidence} /></div>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-sand">
      <div className="container-shell py-8">
        <div className="grid gap-6 md:grid-cols-[1.15fr_1fr_1fr_1.3fr_auto] md:items-center">
          <div>
            <p className="eyebrow">Recruiter snapshot</p>
            <p className="mt-2 text-sm text-slate-600">Quick facts for role fit.</p>
          </div>
          <div className="flex gap-3 md:border-l md:border-slate-300 md:pl-6"><BriefcaseIcon className="h-6 w-6 shrink-0 text-teal-700" /><div><p className="snapshot-label">Primary positioning</p><p className="mt-1 text-sm font-semibold">Business Analyst / Business Systems Analyst</p></div></div>
          <div className="flex gap-3 md:border-l md:border-slate-300 md:pl-6"><MapPinIcon className="h-6 w-6 shrink-0 text-teal-700" /><div><p className="snapshot-label">Location</p><p className="mt-1 text-sm font-semibold">Sydney, Australia</p></div></div>
          <div className="flex gap-3 md:border-l md:border-slate-300 md:pl-6"><IdentificationIcon className="h-6 w-6 shrink-0 text-teal-700" /><div><p className="snapshot-label">Work status</p><p className="mt-1 text-sm font-semibold">Temporary Graduate visa (subclass 485)</p></div></div>
          <a href="/Douglas-Mo-Resume.pdf" download className="button-primary whitespace-nowrap"><DocumentArrowDownIcon className="mr-2 h-5 w-5" />Resume</a>
        </div>
      </div>
    </section>

    <ContactCTA />
  </>;
}
