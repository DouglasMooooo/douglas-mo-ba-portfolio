import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon, CheckCircleIcon } from "@heroicons/react/24/outline";
import ContactCTA from "@/components/ContactCTA";
import DashboardBrief from "@/components/DashboardBrief";
import DashboardMockup from "@/components/DashboardMockup";
import EvidenceAccordion from "@/components/EvidenceAccordion";
import ProcessFlow from "@/components/ProcessFlow";
import SQLBlock from "@/components/SQLBlock";
import { warehouseCase } from "@/data/warehouseData";

export const metadata = {
  title: "Inventory Exception & Management Reporting Layer",
  description: "Reporting extension of the flagship WMS case, covering governed inventory views, exception analytics, dispatch reporting and management KPIs.",
};

const reportingFlow = [
  "Governed transaction data",
  "Calculated inventory visibility",
  "Exception analytics",
  "Dispatch reporting",
  "Management KPIs",
  "Weekly operational reporting",
];

const reportingControls = [
  ["One source", "Every reporting view derives from the governed transaction logic used by the flagship WMS prototype."],
  ["Reconciliation", "Stock, dispatch and exception totals retain a path back to source transactions and business rules."],
  ["Exception focus", "Management views distinguish work requiring action from routine operational volume."],
  ["Reusable cadence", "The same controlled measures support daily operational review and weekly management reporting."],
];

export default function WarehouseReportingPage() {
  return <>
    <section className="case-hero text-white"><div className="container-shell py-14 sm:py-20">
      <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 hover:text-white"><ArrowLeftIcon className="h-4 w-4" />All projects</Link>
      <p className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-sky-300">Reporting extension of the flagship WMS case</p>
      <h1 className="mt-4 max-w-5xl font-[var(--font-manrope)] text-4xl font-bold tracking-tight sm:text-6xl">Inventory Exception & Management Reporting Layer</h1>
      <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-300">A focused reporting prototype that turns governed warehouse transactions into inventory visibility, exception analytics, dispatch reporting and repeatable management measures.</p>
      <div className="mt-8"><Link href="/projects/excel-warehouse-control" className="button-primary bg-white text-ink hover:bg-slate-100">View the flagship operating model <ArrowRightIcon className="ml-2 h-4 w-4" /></Link></div>
    </div></section>

    <section className="section-space"><div className="container-shell">
      <p className="eyebrow">Purpose and boundary</p>
      <h2 className="mt-3 max-w-3xl font-[var(--font-manrope)] text-3xl font-bold">A reporting layer, not a second warehouse system.</h2>
      <p className="mt-4 max-w-3xl leading-7 text-slate-600">This case is deliberately linked to the WMS prototype. It does not repeat transaction capture, stock rules or aftersales workflow design. It shows how the same controlled data can answer operational and management questions without maintaining parallel balances or rebuilding weekly reports.</p>
      <div className="mt-9"><ProcessFlow steps={reportingFlow} /></div>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{reportingControls.map(([title,text]) => <article key={title} className="rounded-xl border border-slate-200 bg-white p-5"><CheckCircleIcon className="h-5 w-5 text-teal-700" /><h3 className="mt-4 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</div>
    </div></section>

    <section className="section-space bg-slate-50"><div className="container-shell">
      <p className="eyebrow">Reporting prototype</p>
      <h2 className="mt-3 max-w-3xl font-[var(--font-manrope)] text-3xl font-bold">Operational questions become governed views.</h2>
      <div className="mt-8"><DashboardBrief context={warehouseCase.dashboardContext} /></div>
      <div className="mt-8"><DashboardMockup title="Inventory Exception & Management Reporting Layer" kpis={warehouseCase.kpis} charts={warehouseCase.charts} /></div>
      <p className="mt-5 text-xs leading-5 text-slate-500">All values are illustrative synthetic data. This is a reporting prototype, not evidence of production deployment or measured performance improvement.</p>
    </div></section>

    <section className="section-space"><div className="container-shell">
      <p className="eyebrow">Supporting evidence</p>
      <h2 className="mt-3 max-w-3xl font-[var(--font-manrope)] text-3xl font-bold">Logic remains available without duplicating the WMS story.</h2>
      <div className="mt-8"><EvidenceAccordion title="Reporting and reconciliation SQL" summary={`${warehouseCase.sql.length} queries supporting inventory, dispatch, exception and reporting decisions.`}><div className="grid gap-6 xl:grid-cols-2">{warehouseCase.sql.map(item => <SQLBlock key={item.title} {...item} />)}</div></EvidenceAccordion></div>
      <div className="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-6"><p className="text-sm font-bold text-teal-900">How this connects to the flagship case</p><p className="mt-2 text-sm leading-6 text-teal-900">The WMS case defines workflow, transaction rules, information-quality controls, exception ownership and UAT. This extension uses those governed outputs for analysis and management action.</p><Link href="/projects/excel-warehouse-control#reporting" className="mt-4 inline-flex items-center text-sm font-bold text-teal-800 hover:text-teal-950">Open the integrated reporting section <ArrowRightIcon className="ml-2 h-4 w-4" /></Link></div>
    </div></section>
    <ContactCTA />
  </>;
}
