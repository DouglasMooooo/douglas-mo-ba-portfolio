import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon, CheckCircleIcon, CircleStackIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import BeforeAfter from "@/components/BeforeAfter";
import ContactCTA from "@/components/ContactCTA";
import EvidenceAccordion from "@/components/EvidenceAccordion";
import MyContribution from "@/components/MyContribution";
import ProjectSnapshot from "@/components/ProjectSnapshot";

export const metadata = {
  title: "Lightweight WMS & Aftersales Inventory Control",
  description: "Flagship business analysis case study covering warehouse controls, stock transactions, serial tracking, aftersales returns, exceptions, UAT planning and future ERP alignment.",
};

const snapshot = {
  problem: "Fragmented spreadsheet records made it difficult to reconcile physical stock, aftersales movements and ERP references consistently.",
  role: "Business analyst and prototype designer",
  domain: "Warehouse operations, inventory control and aftersales",
  tools: ["Google Sheets", "Process mapping", "Business rules", "Data modelling", "UAT planning"],
  deliverables: ["Transaction-ledger model", "Stock rules", "Exception view", "Warehouse layout", "Requirements and UAT scenarios"],
  outcomeLabel: "Prototype outcome" as const,
  impact: ["A controlled model for calculating current stock, tracing serialised units and surfacing exceptions"],
  projectType: "Real-world inspired prototype",
  dataStatus: "Operating logic is reformatted; public examples and identifiers are synthetic",
};

const contributions = [
  "I mapped the warehouse dispatch, replacement and return workflow.",
  "I identified gaps between physical stock, spreadsheet records and ERP references.",
  "I defined stock status, movement, exception and reconciliation rules.",
  "I designed a transaction-ledger model as the single source of stock movement.",
  "I structured location, mixed-pallet and serial-number tracking logic.",
  "I translated the operating model into requirements, acceptance criteria and planned UAT scenarios.",
];

const before = ["Fragmented spreadsheets", "Manual reconciliation", "Limited traceability", "Inconsistent status definitions", "Delayed exception detection", "Weak linkage between physical stock and ERP records"];
const after = ["Controlled transaction ledger", "Standardised business rules", "Clear stock status", "Serial-number traceability", "Exception view", "Consistent ERP reporting logic", "Audit-ready transaction history"];
const flow = ["Inbound / Return / Dispatch transaction", "Transaction ledger", "Business rules", "Current stock view", "Exception monitoring", "ERP reporting / management dashboard"];
const rules = [
  ["Opening / Inbound", "Adds quantity to the destination location."],
  ["Prepared", "Records readiness but does not change current stock."],
  ["Outbound", "Subtracts quantity when a unit leaves the warehouse."],
  ["Return_to_Repair", "Adds the returned faulty unit to the repair location."],
  ["Move", "Transfers quantity between locations with no net stock change."],
  ["Adjustment", "Corrects a verified variance and requires a clear reason."],
];
const modules = [
  ["Transaction ledger", "One append-style record of stock-affecting events, linked to business references."],
  ["Controlled masters", "Valid products, locations and actions prevent inconsistent labels from entering the model."],
  ["Current stock view", "Movement rules calculate stock by SKU, location, container and serial number."],
  ["Exception monitoring", "Missing fields, negative balances and open aftersales returns remain visible for review."],
  ["Reporting layer", "Operational and management views reuse the same governed transaction logic."],
  ["ERP alignment", "ERP shipment references remain attached to warehouse events for future reconciliation or integration."],
];
const uat = [
  "Opening and inbound transactions increase current stock.",
  "Prepared transactions have zero stock effect.",
  "Outbound transactions reduce stock at the source location.",
  "Return_to_Repair adds the serialised unit to the repair location.",
  "Move transactions balance the source and destination with no net change.",
  "A negative calculated balance is flagged for investigation.",
  "Mixed-container totals reconcile to the underlying SKU detail.",
  "Required serial numbers and ERP references are validated for relevant actions.",
];

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <div className="max-w-3xl"><p className="eyebrow">{eyebrow}</p><h2 className="mt-3 font-[var(--font-manrope)] text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2><p className="mt-4 leading-7 text-slate-600">{text}</p></div>;
}

export default function ExcelWarehouseControlPage() {
  return <>
    <section className="case-hero text-white"><div className="container-shell py-14 sm:py-20">
      <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 hover:text-white"><ArrowLeftIcon className="h-4 w-4" />All projects</Link>
      <p className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-teal-300">Flagship case study · Warehouse and aftersales</p>
      <h1 className="mt-4 max-w-5xl font-[var(--font-manrope)] text-4xl font-bold tracking-tight sm:text-6xl">Lightweight WMS & Aftersales Inventory Control</h1>
      <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-300">A real-world inspired prototype that translates warehouse pain points into controlled transactions, stock rules, traceability, exception monitoring and an ERP-ready data structure.</p>
      <p className="mt-6 inline-flex rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-xs font-bold text-amber-200">Prototype · not represented as a deployed WMS</p>
    </div></section>

    <nav aria-label="Case study sections" className="sticky top-[65px] z-30 hidden border-y border-slate-200 bg-white/95 backdrop-blur lg:block"><div className="container-shell flex gap-7 overflow-x-auto py-3 text-xs font-bold text-slate-600">
      <a href="#context">Context</a><a href="#contribution">My contribution</a><a href="#solution">Solution</a><a href="#rules">Rules</a><a href="#uat">UAT</a><a href="#outcome">Outcome</a><a href="#evidence">Evidence</a>
    </div></nav>

    <ProjectSnapshot study={snapshot} />

    <section id="context" className="section-space"><div className="container-shell">
      <SectionHeading eyebrow="Business context" title="The core issue was control across physical stock, spreadsheets and ERP references." text="Warehouse and aftersales events used different references and did not always occur at the same time. The analysis focused on creating a practical control layer without claiming to replace an enterprise ERP or WMS." />
      <div className="mt-10"><BeforeAfter before={before} after={after} afterTitle="Proposed after state" /></div>
    </div></section>

    <section id="contribution" className="section-space bg-sand"><div className="container-shell"><MyContribution items={contributions} /></div></section>

    <section id="solution" className="section-space"><div className="container-shell">
      <SectionHeading eyebrow="Proposed solution" title="Input once, apply controlled rules, reuse the result." text="The transaction ledger is the operational centre. Master data constrains inputs, business rules calculate stock and downstream views support floor operations, exception review and management reporting." />
      <ol className="mt-10 grid gap-3 lg:grid-cols-6">{flow.map((step,index) => <li key={step} className="relative rounded-xl border border-slate-200 bg-white p-4"><span className="text-[10px] font-bold uppercase tracking-[0.14em] text-teal-700">Step {index + 1}</span><p className="mt-2 text-sm font-bold leading-5 text-slate-800">{step}</p>{index < flow.length - 1 && <ArrowRightIcon aria-hidden="true" className="absolute -right-4 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-slate-300 lg:block" />}</li>)}</ol>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{modules.map(([title,text]) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><CircleStackIcon className="h-6 w-6 text-teal-700" /><h3 className="mt-4 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</div>
    </div></section>

    <section id="rules" className="section-space bg-ink text-white"><div className="container-shell">
      <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">Requirements and business rules</p><h2 className="mt-3 font-[var(--font-manrope)] text-3xl font-bold sm:text-4xl">Stock status follows the event, not a manually maintained total.</h2><p className="mt-4 leading-7 text-slate-300">Each action has a defined stock effect and required fields. Current stock is derived from the ledger, which reduces the risk of competing balances across multiple sheets.</p></div>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{rules.map(([action,text]) => <article key={action} className="rounded-xl border border-white/10 bg-white/5 p-5"><p className="font-mono text-xs font-bold text-teal-300">{action}</p><p className="mt-3 text-sm leading-6 text-slate-300">{text}</p></article>)}</div>
      <div className="mt-8 rounded-xl border border-amber-300/20 bg-amber-300/10 p-5 text-sm leading-6 text-amber-100"><strong>Control boundary:</strong> reporting sheets are calculated views. They are not alternate input ledgers, and any accepted future AI suggestion would still become a validated human-confirmed ledger transaction.</div>
    </div></section>

    <section id="uat" className="section-space"><div className="container-shell">
      <SectionHeading eyebrow="UAT and validation" title="Planned scenarios test stock effects and operational exceptions." text="These scenarios define how the prototype should be validated. They are not presented as completed production UAT or business sign-off." />
      <div className="mt-10 grid gap-4 md:grid-cols-2">{uat.map((item,index) => <div key={item} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5"><span className="font-mono text-xs font-bold text-teal-700">UAT-{String(index + 1).padStart(2,"0")}</span><p className="text-sm leading-6 text-slate-700">{item}</p></div>)}</div>
    </div></section>

    <section id="outcome" className="section-space bg-sand"><div className="container-shell">
      <SectionHeading eyebrow="Prototype outcome" title="A governed operating model with a credible integration path." text="The prototype demonstrates how warehouse events can be standardised and traced through one transaction model. Expected impact is clearer stock status, earlier exception visibility and more consistent ERP reporting logic; no production deployment or quantified saving is claimed." />
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-6"><CheckCircleIcon className="h-6 w-6 text-teal-700" /><h3 className="mt-4 font-bold">What the prototype demonstrates</h3><p className="mt-2 text-sm leading-6 text-slate-600">Requirements, process design, transaction modelling, current-stock logic, traceability and exception controls.</p></article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6"><ExclamationTriangleIcon className="h-6 w-6 text-amber-600" /><h3 className="mt-4 font-bold">What remains unproven</h3><p className="mt-2 text-sm leading-6 text-slate-600">Production adoption, user outcomes, measured time savings and formal ERP integration.</p></article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6"><ArrowRightIcon className="h-6 w-6 text-teal-700" /><h3 className="mt-4 font-bold">Next validation step</h3><p className="mt-2 text-sm leading-6 text-slate-600">Run structured UAT with approved sample transactions, resolve exceptions and confirm integration fields with system owners.</p></article>
      </div>
    </div></section>

    <section id="evidence" className="section-space"><div className="container-shell">
      <SectionHeading eyebrow="Supporting evidence" title="Detail is available without slowing the first read." text="Operational rules and examples are collapsed by default so recruiters can scan the case while reviewers can inspect the underlying logic." />
      <div className="mt-10 space-y-4">
        <EvidenceAccordion title="Ledger actions and stock effects" summary="The controlled action list that drives current-stock calculations."><div className="overflow-x-auto"><table className="min-w-[640px] w-full text-left text-sm"><thead><tr className="border-b border-slate-200 text-slate-500"><th className="pb-3">Action</th><th className="pb-3">Effect</th><th className="pb-3">Control purpose</th></tr></thead><tbody className="divide-y divide-slate-100">{rules.map(([action,effect]) => <tr key={action}><td className="py-3 font-mono text-xs font-bold text-teal-700">{action}</td><td className="py-3 text-slate-600">{action === "Prepared" || action === "Move" ? "0 / balanced" : action === "Outbound" ? "−" : "± based on direction"}</td><td className="py-3 text-slate-600">{effect}</td></tr>)}</tbody></table></div></EvidenceAccordion>
        <EvidenceAccordion title="Mixed pallet and serial-number logic" summary="How the model handles several SKUs in one location and unit-level aftersales traceability."><div className="grid gap-6 md:grid-cols-2"><div><h3 className="font-bold">Mixed pallets</h3><p className="mt-2 text-sm leading-6 text-slate-600">A Container_Code groups multiple SKU lines at one physical location. The floor view shows a concise container summary while the detail view preserves SKU-level quantities.</p></div><div><h3 className="font-bold">Serial numbers</h3><p className="mt-2 text-sm leading-6 text-slate-600">Serial capture is required where unit identity supports replacement and repair traceability. Quantity-based stock does not receive unnecessary serial-level complexity.</p></div></div></EvidenceAccordion>
        <EvidenceAccordion title="Warehouse location model" summary="The location hierarchy used for rack slots and operational zones."><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{["Rack position", "Dispatch zone", "Repair zone", "Return / flexible zone"].map(item => <div key={item} className="rounded-xl bg-slate-50 p-4 text-sm font-semibold text-slate-700">{item}</div>)}</div></EvidenceAccordion>
        <EvidenceAccordion title="Future AI assistance" summary="A governed roadmap, not a deployed capability."><p className="text-sm leading-6 text-slate-600">A future AI layer could explain exceptions, suggest missing fields, support document extraction or identify replenishment signals. It would not write directly to calculated views or replace deterministic stock rules.</p><p className="mt-4 rounded-xl bg-violet-50 p-4 text-sm font-bold text-violet-900">Read → suggest → validate → human confirm → transaction ledger</p></EvidenceAccordion>
      </div>
      <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-6 text-slate-600"><strong className="text-slate-900">Data note:</strong> the underlying Google Sheet contains real operational data and is not modified or exposed by this portfolio refactor. Public examples use synthetic identifiers and quantities.</div>
    </div></section>

    <ContactCTA />
  </>;
}
