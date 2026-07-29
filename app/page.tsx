import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowsRightLeftIcon,
  BriefcaseIcon,
  CalculatorIcon,
  ChartBarSquareIcon,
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

export const metadata = {
  title: "Business Analyst connecting operations, finance and data",
  description: "Douglas Mo connects operations, finance and data through workflow improvement, information-quality controls, requirements and decision-ready reporting.",
};

const deliverySteps = [
  { label: "Understand", text: "Frame the problem", icon: MagnifyingGlassIcon },
  { label: "Analyse", text: "Structure evidence", icon: TableCellsIcon },
  { label: "Design", text: "Define the response", icon: ClipboardDocumentListIcon },
  { label: "Validate", text: "Test the logic", icon: CheckBadgeIcon },
  { label: "Support action", text: "Enable decisions", icon: UserGroupIcon },
];

const wmsEvidence = [
  { label: "Process & workflow", text: "Current and target-state design", icon: ArrowsRightLeftIcon },
  { label: "Data & controls", text: "Ledger, rules and exceptions", icon: CircleStackIcon },
  { label: "Requirements", text: "Stories and acceptance criteria", icon: ClipboardDocumentListIcon },
  { label: "Validation", text: "Traceability and UAT scenarios", icon: CheckBadgeIcon },
];

const powerBiEvidence = [
  { label: "Power Query", text: "Repeatable transformation controls", icon: FunnelIcon },
  { label: "Data model", text: "Star schema and relationships", icon: CircleStackIcon },
  { label: "DAX", text: "Governed measures and variance", icon: CalculatorIcon },
  { label: "Decision views", text: "Exceptions and drill-through", icon: PresentationChartLineIcon },
];

const selectedEvidence = [
  ["01", "Problem", "Clarify the business problem and decision."],
  ["02", "Requirements", "Define behaviour, rules and quality."],
  ["03", "Data & analysis", "Structure evidence and test logic."],
  ["04", "Design", "Connect workflow, controls and reporting."],
  ["05", "Validation", "Prepare acceptance criteria and UAT."],
  ["06", "Decision support", "Make ownership and next action visible."],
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
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600">A business-systems prototype showing how I redesign workflow, define operational controls and translate warehouse problems into requirements and testable logic.</p>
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
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600">A Power BI decision-support prototype connecting transformation, governed measures, commercial exceptions and management action using synthetic data.</p>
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
          <div className="flex gap-3 md:border-l md:border-slate-300 md:pl-6"><BriefcaseIcon className="h-6 w-6 shrink-0 text-teal-700" /><div><p className="snapshot-label">Role</p><p className="mt-1 text-sm font-semibold">Business / Power BI Analyst</p></div></div>
          <div className="flex gap-3 md:border-l md:border-slate-300 md:pl-6"><MapPinIcon className="h-6 w-6 shrink-0 text-teal-700" /><div><p className="snapshot-label">Location</p><p className="mt-1 text-sm font-semibold">Sydney, Australia</p></div></div>
          <div className="flex gap-3 md:border-l md:border-slate-300 md:pl-6"><IdentificationIcon className="h-6 w-6 shrink-0 text-teal-700" /><div><p className="snapshot-label">Work status</p><p className="mt-1 text-sm font-semibold">Temporary Graduate visa (subclass 485)</p></div></div>
          <a href="/Douglas-Mo-Resume.pdf" download className="button-primary whitespace-nowrap"><DocumentArrowDownIcon className="mr-2 h-5 w-5" />Resume</a>
        </div>
      </div>
    </section>

    <section className="section-space bg-white">
      <div className="container-shell">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="eyebrow">Selected evidence</p><h2 className="mt-3 font-[var(--font-manrope)] text-3xl font-bold">A consistent delivery pattern across domains</h2></div>
          <Link href="/toolkit" className="rule-link">View toolkit <ArrowRightIcon className="ml-2 h-4 w-4" /></Link>
        </div>
        <ol className="grid md:grid-cols-3 xl:grid-cols-6">
          {selectedEvidence.map(([number, title, text]) => <li key={number} className="border-b border-slate-200 py-6 md:border-r md:px-5 md:first:pl-0 xl:border-b-0 xl:last:border-r-0">
            <span className="text-xs font-extrabold text-teal-700">{number}</span>
            <h3 className="mt-2 text-sm font-bold">{title}</h3>
            <p className="mt-2 text-xs leading-5 text-slate-500">{text}</p>
          </li>)}
        </ol>
        <div className="mt-10 grid gap-5 border-t border-slate-200 pt-8 sm:grid-cols-3">
          <div className="flex gap-3"><ChartBarSquareIcon className="h-6 w-6 shrink-0 text-teal-700" /><p className="text-sm leading-6 text-slate-600"><strong className="block text-ink">Decision-led analysis</strong>Tools follow the business question.</p></div>
          <div className="flex gap-3"><CircleStackIcon className="h-6 w-6 shrink-0 text-teal-700" /><p className="text-sm leading-6 text-slate-600"><strong className="block text-ink">Governed information</strong>Definitions and controls remain visible.</p></div>
          <div className="flex gap-3"><CheckBadgeIcon className="h-6 w-6 shrink-0 text-teal-700" /><p className="text-sm leading-6 text-slate-600"><strong className="block text-ink">Testable delivery</strong>Requirements connect to acceptance and UAT.</p></div>
        </div>
      </div>
    </section>
    <ContactCTA />
  </>;
}
