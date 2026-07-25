import Link from "next/link";
import { ArrowRightIcon, CheckCircleIcon } from "@heroicons/react/24/outline";
import ContactCTA from "@/components/ContactCTA";
import ResumeCTA from "@/components/ResumeCTA";

export const metadata = {
  title: "Business Analyst connecting operations, finance and data",
  description: "Douglas Mo connects operations, finance and data through workflow improvement, information-quality controls, requirements and decision-ready reporting.",
};

const highlights = [
  ["Cross-functional experience", "Experience across finance, commercial operations, retail and warehouse workflows since 2021"],
  ["Workflow improvement", "Current-state analysis, target-state design, hand-offs, rework and communication reduction"],
  ["Information controls", "Completeness, validity, consistency, reconciliation and exception ownership"],
  ["Requirements and UAT", "Business rules, traceability, acceptance criteria and planned validation scenarios"],
  ["Power BI, SQL & data modelling", "Power Query, star-schema modelling, DAX, KPI governance, exception reporting and decision-ready dashboards"],
  ["Operational domains", "Warehouse, inventory, aftersales, commercial reporting and retail replenishment"],
];

const capabilities = [
  ["Requirements and systems thinking", "I turn operational gaps into scoped requirements, business rules, user stories and test scenarios."],
  ["Process and control design", "I connect the current workflow, ownership, exceptions and controls before proposing technology."],
  ["Data and reporting", "I use Power Query, star-schema models, DAX, SQL and governed KPIs to make decisions and data-quality issues visible."],
  ["Finance and operations context", "My accounting and operational background helps me recognise reconciliation, status and control problems."],
];

export default function Home() {
  return <>
    <section className="case-hero text-white"><div className="container-shell py-16 sm:py-24">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">Douglas Mo · Business Analyst · Sydney</p>
      <h1 className="mt-5 max-w-5xl font-[var(--font-manrope)] text-5xl font-bold tracking-tight sm:text-7xl">Business Analyst connecting operations, finance and data.</h1>
      <p className="mt-6 max-w-3xl text-xl leading-8 text-slate-200">I translate fragmented workflows and operational data into clear requirements, controlled processes, reliable information and decision-ready reporting.</p>
      <div className="mt-9 flex flex-wrap gap-3"><Link href="/projects/excel-warehouse-control" className="button-primary bg-white text-ink hover:bg-slate-100">View Flagship WMS Case Study <ArrowRightIcon className="ml-2 h-4 w-4" /></Link><ResumeCTA inverse /></div>
      <div className="mt-6 flex gap-6 text-sm font-semibold"><Link href="/projects" className="text-slate-300 hover:text-white">View all projects</Link><Link href="/contact" className="text-slate-300 hover:text-white">Contact me</Link></div>
    </div></section>

    <section className="border-b border-slate-200 bg-white"><div className="container-shell py-8"><p className="eyebrow">Professional highlights</p><dl className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">{highlights.map(([label,value]) => <div key={label} className="border-l-2 border-slate-200 pl-4"><dt className="text-sm font-bold">{label}</dt><dd className="mt-1 text-xs leading-5 text-slate-600">{value}</dd></div>)}</dl></div></section>

    <section className="section-space"><div className="container-shell">
      <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
        <div><p className="eyebrow">Featured case study</p><h2 className="mt-3 font-[var(--font-manrope)] text-3xl font-bold">Lightweight WMS & Aftersales Inventory Control</h2><p className="mt-4 leading-7 text-slate-600">The strongest example of how I connect workflow optimisation, warehouse control, information quality, exception ownership and management reporting.</p></div>
        <article className="rounded-2xl border border-slate-300 bg-white p-6 shadow-soft sm:p-8">
          <div className="grid gap-6 md:grid-cols-2"><div><p className="snapshot-label">Business problem</p><p className="mt-2 text-sm leading-6">Fragmented records and repeated clarification weakened stock, dispatch, aftersales and reporting control.</p></div><div><p className="snapshot-label">My role</p><p className="mt-2 text-sm leading-6">Business analyst and operating-model designer for a spreadsheet-based prototype.</p></div><div><p className="snapshot-label">What I designed</p><p className="mt-2 text-sm leading-6">A target-state workflow, transaction ledger, field controls, exception ownership and reusable reporting layer.</p></div><div><p className="snapshot-label">Expected impact</p><p className="mt-2 text-sm leading-6">Less re-entry and clarification, earlier exception action and more reliable information reuse.</p></div></div>
          <div className="mt-7 border-t border-slate-200 pt-6"><p className="snapshot-label">Main deliverables</p><div className="mt-3 flex flex-wrap gap-2">{["Workflow design","Transaction ledger","Quality framework","Exception matrix","Reporting layer","UAT traceability"].map(item => <span key={item} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">{item}</span>)}</div><Link href="/projects/excel-warehouse-control" className="mt-6 inline-flex items-center text-sm font-bold text-teal-700 hover:text-teal-900">View case study <ArrowRightIcon className="ml-2 h-4 w-4" /></Link></div>
        </article>
      </div>
    </div></section>

    <section className="section-space border-t border-slate-200 bg-slate-50"><div className="container-shell">
      <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
        <div><p className="eyebrow">Featured analytical case</p><h2 className="mt-3 font-[var(--font-manrope)] text-3xl font-bold">Commercial Performance & Revenue Risk Dashboard</h2><p className="mt-4 leading-7 text-slate-600">A focused demonstration of how I connect Power Query, star-schema modelling, DAX and interactive reporting to commercial decisions.</p></div>
        <article className="rounded-2xl border border-yellow-200 bg-white p-6 shadow-soft sm:p-8">
          <div className="flex flex-wrap gap-2">{["Power BI","Power Query","DAX","Data Modelling","Commercial Analytics"].map(item => <span key={item} className="rounded-full bg-yellow-50 px-3 py-1.5 text-xs font-bold text-yellow-900">{item}</span>)}</div>
          <div className="mt-7 grid gap-6 md:grid-cols-2"><div><p className="snapshot-label">Business question</p><p className="mt-2 text-sm leading-6">What changed in revenue and margin, why does it matter, and where should management act?</p></div><div><p className="snapshot-label">Model</p><p className="mt-2 text-sm leading-6">Repeatable Power Query controls, a star-schema semantic model and governed commercial measures.</p></div><div><p className="snapshot-label">Experience</p><p className="mt-2 text-sm leading-6">Executive overview, customer risk, product margin, exceptions and drill-through concepts.</p></div><div><p className="snapshot-label">Boundary</p><p className="mt-2 text-sm leading-6">Portfolio prototype using synthetic data; not presented as a deployed BI solution.</p></div></div>
          <Link href="/projects/commercial-performance-power-bi" className="mt-7 inline-flex items-center text-sm font-bold text-teal-700 hover:text-teal-900">View Power BI case study <ArrowRightIcon className="ml-2 h-4 w-4" /></Link>
        </article>
      </div>
    </div></section>

    <section className="section-space border-t border-slate-200 bg-white"><div className="container-shell">
      <p className="eyebrow">What I bring</p><h2 className="mt-3 max-w-2xl font-[var(--font-manrope)] text-3xl font-bold">Business analysis grounded in operational reality</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">{capabilities.map(([title,text]) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><CheckCircleIcon className="h-5 w-5 text-teal-700" /><h3 className="mt-4 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</div>
    </div></section>
    <ContactCTA />
  </>;
}
