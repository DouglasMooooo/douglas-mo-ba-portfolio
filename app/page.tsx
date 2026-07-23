import Link from "next/link";
import { ArrowRightIcon, CheckCircleIcon } from "@heroicons/react/24/outline";
import ContactCTA from "@/components/ContactCTA";
import ResumeCTA from "@/components/ResumeCTA";

export const metadata = {
  title: "Business Analyst connecting operations, finance and data",
  description: "Douglas Mo connects operational processes, financial controls and data to create clear requirements, controlled workflows and decision-ready reporting.",
};

const highlights = [
  ["4+ years cross-functional experience", "Accounting, commercial operations, retail, AI workflows and warehouse processes"],
  ["Current operational exposure", "Warehouse coordination, ERP and inventory records, logistics and stock reconciliation"],
  ["Five case studies", "System design, commercial analysis, retail operations, reporting and finance controls"],
  ["End-to-end BA capability", "Requirements, process mapping, business rules, SQL, reporting and planned UAT"],
  ["Work status", "Sydney-based with full Australian working rights"],
];

const capabilities = [
  ["Requirements and systems thinking", "I turn operational gaps into scoped requirements, business rules, user stories and test scenarios."],
  ["Process and control design", "I connect the current workflow, ownership, exceptions and controls before proposing technology."],
  ["Data and reporting", "I use SQL, KPI definitions and reporting prototypes to make decisions and data-quality issues visible."],
  ["Finance and operations context", "My accounting and operational background helps me recognise reconciliation, status and control problems."],
];

export default function Home() {
  return <>
    <section className="case-hero text-white"><div className="container-shell py-16 sm:py-24">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">Douglas Mo · Business Analyst · Sydney</p>
      <h1 className="mt-5 max-w-5xl font-[var(--font-manrope)] text-5xl font-bold tracking-tight sm:text-7xl">Business Analyst connecting operations, finance and data.</h1>
      <p className="mt-6 max-w-3xl text-xl leading-8 text-slate-200">I translate fragmented processes and operational data into clear requirements, controlled workflows and decision-ready reporting.</p>
      <div className="mt-9 flex flex-wrap gap-3"><Link href="/projects/excel-warehouse-control" className="button-primary bg-white text-ink hover:bg-slate-100">View flagship WMS case <ArrowRightIcon className="ml-2 h-4 w-4" /></Link><ResumeCTA inverse /></div>
      <div className="mt-6 flex gap-6 text-sm font-semibold"><Link href="/projects" className="text-slate-300 hover:text-white">View all projects</Link><Link href="/contact" className="text-slate-300 hover:text-white">Contact me</Link></div>
    </div></section>

    <section className="border-b border-slate-200 bg-white"><div className="container-shell py-8"><p className="eyebrow">Professional highlights</p><dl className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">{highlights.map(([label,value]) => <div key={label} className="border-l-2 border-slate-200 pl-4"><dt className="text-sm font-bold">{label}</dt><dd className="mt-1 text-xs leading-5 text-slate-600">{value}</dd></div>)}</dl></div></section>

    <section className="section-space"><div className="container-shell">
      <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
        <div><p className="eyebrow">Featured case study</p><h2 className="mt-3 font-[var(--font-manrope)] text-3xl font-bold">Lightweight WMS & Aftersales Inventory Control</h2><p className="mt-4 leading-7 text-slate-600">The strongest example of how I connect warehouse operations, ERP references, business rules, inventory data and reporting controls.</p></div>
        <article className="rounded-2xl border border-slate-300 bg-white p-6 shadow-soft sm:p-8">
          <div className="grid gap-6 md:grid-cols-2"><div><p className="snapshot-label">Business problem</p><p className="mt-2 text-sm leading-6">Fragmented records made physical stock, ERP references, mixed pallets, dispatch and repair returns difficult to reconcile.</p></div><div><p className="snapshot-label">My role</p><p className="mt-2 text-sm leading-6">Business analyst and system designer for a spreadsheet-based control prototype.</p></div><div><p className="snapshot-label">What I designed</p><p className="mt-2 text-sm leading-6">A single transaction ledger, master data, stock rules, current-stock view, warehouse layout and exception reporting.</p></div><div><p className="snapshot-label">Prototype outcome</p><p className="mt-2 text-sm leading-6">A traceable model that demonstrates consistent stock status and audit-ready movement history.</p></div></div>
          <div className="mt-7 border-t border-slate-200 pt-6"><p className="snapshot-label">Main deliverables</p><div className="mt-3 flex flex-wrap gap-2">{["Transaction ledger","Business rules","Stock calculation","Exception dashboard","UAT scenarios"].map(item => <span key={item} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">{item}</span>)}</div><Link href="/projects/excel-warehouse-control" className="mt-6 inline-flex items-center text-sm font-bold text-teal-700 hover:text-teal-900">View case study <ArrowRightIcon className="ml-2 h-4 w-4" /></Link></div>
        </article>
      </div>
    </div></section>

    <section className="section-space bg-slate-50"><div className="container-shell">
      <p className="eyebrow">What I bring</p><h2 className="mt-3 max-w-2xl font-[var(--font-manrope)] text-3xl font-bold">Business analysis grounded in operational reality</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">{capabilities.map(([title,text]) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><CheckCircleIcon className="h-5 w-5 text-teal-700" /><h3 className="mt-4 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</div>
    </div></section>
    <ContactCTA />
  </>;
}
