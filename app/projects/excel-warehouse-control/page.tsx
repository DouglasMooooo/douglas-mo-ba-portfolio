import Link from "next/link";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  CircleStackIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";
import BeforeAfter from "@/components/BeforeAfter";
import ContactCTA from "@/components/ContactCTA";
import DashboardBrief from "@/components/DashboardBrief";
import DashboardMockup from "@/components/DashboardMockup";
import DataTable from "@/components/DataTable";
import EvidenceAccordion from "@/components/EvidenceAccordion";
import MyContribution from "@/components/MyContribution";
import ProcessFlow from "@/components/ProcessFlow";
import ProjectSnapshot from "@/components/ProjectSnapshot";
import SQLBlock from "@/components/SQLBlock";
import { warehouseCase } from "@/data/warehouseData";
import {
  communicationReplacements,
  exceptionRules,
  informationQuality,
  rackRules,
  reworkItems,
  traceabilityChain,
  workflowChanges,
  wmsAsIs,
  wmsToBe,
} from "@/data/wmsContent";

export const metadata = {
  title: "Lightweight WMS & Aftersales Inventory Control",
  description: "Flagship business analysis case study covering warehouse workflow optimisation, transaction control, information quality, exception ownership, reporting, UAT and ERP alignment.",
};

const snapshot = {
  problem: "Fragmented records and repeated clarification made it difficult to control physical stock, aftersales movements, dispatch status and ERP references consistently.",
  role: "Business analyst and prototype designer",
  domain: "Warehouse operations, inventory control and aftersales",
  tools: ["Google Sheets", "Process mapping", "Business rules", "Data modelling", "SQL", "UAT planning"],
  deliverables: ["Target-state workflow", "Transaction-ledger model", "Information-quality controls", "Exception matrix", "Reporting layer", "Traceability and UAT"],
  outcomeLabel: "Expected impact" as const,
  impact: ["Less repeated clarification and re-entry, clearer exception ownership and one reusable transaction source for operations and reporting"],
  projectType: "Real-world inspired prototype",
  dataStatus: "Operating logic is reformatted; public examples, identifiers and reporting values are synthetic",
};

const contributions = [
  "I mapped the warehouse dispatch, replacement and return workflow.",
  "I identified repeated clarification, data re-entry and reconciliation points across warehouse, aftersales and reporting.",
  "I defined stock status, movement, information-quality, exception and escalation rules.",
  "I designed a transaction-ledger model as the single source of stock movement.",
  "I modelled location, mixed-pallet and serial-number tracking using the actual Left/Right pallet-position rule.",
  "I translated business problems into requirements, traceability, acceptance criteria and planned UAT scenarios.",
  "I integrated inventory and dispatch analytics as the management reporting layer of the same operating model.",
];

const before = ["Fragmented spreadsheets", "Clarification through email, chat and phone", "Manual reconciliation and re-entry", "Limited serial-number traceability", "Inconsistent status definitions", "Delayed exception detection", "Weak linkage between physical stock and ERP records"];
const after = ["Controlled transaction ledger", "Visible preparation, pickup and return status", "Standardised field and stock rules", "Left/Right location traceability", "Exception ownership and escalation", "Reusable operational and management reporting", "Audit-ready transaction history"];
const architecture = ["Operational workflow", "Transaction control", "Information-quality controls", "Inventory calculation", "Exception management", "Management reporting", "ERP alignment", "Future system roadmap"];
const rules = [
  ["Opening / Inbound", "Adds quantity to the destination location."],
  ["Prepared", "Records readiness but does not change current stock."],
  ["Outbound", "Subtracts quantity when a unit leaves the warehouse."],
  ["Return_to_Repair", "Adds the returned faulty unit to the repair location."],
  ["Move", "Transfers quantity between locations with no net stock change."],
  ["Adjustment", "Corrects a verified variance and requires a reason and source-row traceability."],
];
const uat = [
  "Opening and inbound transactions increase current stock.",
  "Prepared transactions have zero stock effect and old Prepared rows appear in the exception view.",
  "Outbound transactions reduce stock and require SH_No, SKU, quantity, SN, pickup code and source location.",
  "Return_to_Repair adds the serialised unit to the repair location and closes the linked pending-return exception.",
  "Move transactions balance the source and destination with no net change.",
  "Invalid SKU, action or location values are rejected or surfaced as validation exceptions.",
  "A negative calculated balance is flagged and assigned for investigation.",
  "Mixed-container totals reconcile to the underlying SKU detail.",
  "Management reporting totals reconcile to the governed transaction view.",
];

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <div className="max-w-3xl"><p className="eyebrow">{eyebrow}</p><h2 className="mt-3 font-[var(--font-manrope)] text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2><p className="mt-4 leading-7 text-slate-600">{text}</p></div>;
}

function RackLayout({ rack, rows, columns, sides, positions }: { rack: string; rows: number; columns: number; sides: string[]; positions: number }) {
  const displayRows = Array.from({length:rows},(_,index)=>rows-index);
  const cells = Array.from({length:columns},(_,index)=>index+1).flatMap(column => sides.map(side => ({column,side})));
  return <article className="rounded-2xl border border-slate-200 bg-white p-5">
    <div className="flex items-end justify-between gap-4"><div><p className="snapshot-label">{rack} location model</p><h3 className="mt-2 font-bold">{rows} rows × {columns} columns × L/R</h3></div><p className="text-sm font-bold text-teal-700">{positions} positions</p></div>
    <div className="mt-5 overflow-x-auto"><div className="min-w-[720px] space-y-2">{displayRows.map(row => <div key={row} className="grid gap-2" style={{gridTemplateColumns:`repeat(${columns * sides.length}, minmax(52px, 1fr))`}}>{cells.map(({column,side}) => <div key={`${row}-${column}-${side}`} className="rounded-md border border-slate-200 bg-slate-50 px-2 py-3 text-center font-mono text-[10px] text-slate-600">{rack}-{row}-{column}-{side}</div>)}</div>)}</div></div>
    <p className="mt-4 text-xs leading-5 text-slate-500">Rows run bottom to top from 1 to {rows}; columns run left to right from 1 to {columns}. Each column has Left and Right positions only.</p>
  </article>;
}

export default function ExcelWarehouseControlPage() {
  return <>
    <section className="case-hero text-white"><div className="container-shell py-14 sm:py-20">
      <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 hover:text-white"><ArrowLeftIcon className="h-4 w-4" />All projects</Link>
      <p className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-teal-300">Flagship case study · Warehouse and aftersales</p>
      <h1 className="mt-4 max-w-5xl font-[var(--font-manrope)] text-4xl font-bold tracking-tight sm:text-6xl">Lightweight WMS & Aftersales Inventory Control</h1>
      <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-300">A real-world inspired prototype that converts fragmented warehouse work into a controlled workflow, reliable transaction data, visible exceptions and reusable management reporting.</p>
      <p className="mt-6 inline-flex rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-xs font-bold text-amber-200">Prototype · not represented as a deployed WMS</p>
    </div></section>

    <nav aria-label="Case study sections" className="sticky top-[65px] z-30 hidden border-y border-slate-200 bg-white/95 backdrop-blur lg:block"><div className="container-shell flex gap-7 overflow-x-auto py-3 text-xs font-bold text-slate-600">
      <a href="#context">Context</a><a href="#workflow">Workflow</a><a href="#communication">Communication</a><a href="#quality">Quality</a><a href="#ownership">Ownership</a><a href="#traceability">Traceability</a><a href="#reporting">Reporting</a><a href="#uat">UAT</a><a href="#evidence">Evidence</a>
    </div></nav>

    <ProjectSnapshot study={snapshot} />

    <section id="context" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeading eyebrow="Business context" title="The problem was not only stock visibility. It was fragmented work." text="Warehouse, dispatch, aftersales and reporting activities relied on separate records and clarification. The proposed design links the work through one controlled transaction model without claiming to replace an enterprise ERP or WMS." />
      <div className="mt-10"><BeforeAfter before={before} after={after} afterTitle="Proposed target state" /></div>
      <div className="mt-10"><MyContribution items={contributions} /></div>
    </div></section>

    <section id="workflow" className="section-space scroll-mt-28 bg-slate-50"><div className="container-shell">
      <SectionHeading eyebrow="Workflow optimisation" title="Capture once, validate once, reuse across operations, control and reporting." text="The target state removes repeated status searching, merges related transaction references, standardises definitions and calculates downstream views from the governed ledger." />
      <div className="mt-10 grid gap-10">
        <div><p className="snapshot-label">As-Is workflow</p><div className="mt-4"><ProcessFlow steps={wmsAsIs} label="As-Is" /></div></div>
        <div><p className="snapshot-label">To-Be workflow</p><div className="mt-4"><ProcessFlow steps={wmsToBe} label="To-Be" /></div></div>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{workflowChanges.map(item => <article key={item.title} className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">{item.title}</p><p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p></article>)}</div>
    </div></section>

    <section id="communication" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeading eyebrow="Communication reduction" title="From clarification-based communication to status-based coordination." text="The target workflow replaces repeated status enquiries with shared operational records. Teams communicate about exceptions and decisions rather than repeatedly requesting basic transaction information. The objective is not to remove communication, but to reduce low-value clarification and make operational communication more actionable." />
      <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white"><table className="min-w-[720px] w-full text-left text-sm"><thead className="bg-ink text-white"><tr><th className="px-5 py-4">Repeated clarification</th><th className="px-5 py-4">Visible control or record</th></tr></thead><tbody className="divide-y divide-slate-100">{communicationReplacements.map(([question,control]) => <tr key={question}><td className="px-5 py-4 text-slate-600">{question}</td><td className="px-5 py-4 font-semibold text-teal-800">{control}</td></tr>)}</tbody></table></div>
    </div></section>

    <section id="solution" className="section-space scroll-mt-28 bg-ink text-white"><div className="container-shell">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">Target-state architecture</p><h2 className="mt-3 max-w-4xl font-[var(--font-manrope)] text-3xl font-bold sm:text-4xl">One operating model from transaction capture to management action.</h2><p className="mt-4 max-w-3xl leading-7 text-slate-300">The transaction ledger is the operational centre. Controlled masters constrain entry, business rules calculate stock and exception logic routes work to an owner.</p>
      <div className="mt-9 [&_li]:border-white/10 [&_li]:bg-white/5 [&_p]:text-slate-200 [&_span]:text-teal-300"><ProcessFlow steps={architecture} /></div>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{rules.map(([action,text]) => <article key={action} className="rounded-xl border border-white/10 bg-white/5 p-5"><p className="font-mono text-xs font-bold text-teal-300">{action}</p><p className="mt-3 text-sm leading-6 text-slate-300">{text}</p></article>)}</div>
    </div></section>

    <section id="locations" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeading eyebrow="Warehouse location rule" title="Two pallet positions per bay: Left and Right only." text="The location model mirrors the actual rack structure. It contains no Middle or M position." />
      <div className="mt-6 grid gap-4 sm:grid-cols-3"><div className="rounded-xl border border-slate-200 bg-white p-5"><p className="snapshot-label">R1</p><p className="mt-2 text-2xl font-bold">48 positions</p><p className="mt-1 text-sm text-slate-600">4 rows × 6 columns × L/R</p></div><div className="rounded-xl border border-slate-200 bg-white p-5"><p className="snapshot-label">R2</p><p className="mt-2 text-2xl font-bold">40 positions</p><p className="mt-1 text-sm text-slate-600">4 rows × 5 columns × L/R</p></div><div className="rounded-xl border border-teal-200 bg-teal-50 p-5"><p className="snapshot-label">Total controlled capacity</p><p className="mt-2 text-2xl font-bold text-teal-900">88 positions</p><p className="mt-1 text-sm text-teal-800">Example code: R1-1-1-L</p></div></div>
      <div className="mt-8 space-y-6">{rackRules.map(rule => <RackLayout key={rule.rack} {...rule} />)}</div>
    </div></section>

    <section id="quality" className="section-space scroll-mt-28 bg-slate-50"><div className="container-shell">
      <SectionHeading eyebrow="Information-quality control framework" title="Translate quality expectations into field-level controls." text="My BA contribution is to convert completeness, validity, consistency, uniqueness and timeliness expectations into field rules, ownership, exception handling and acceptance criteria." />
      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{informationQuality.map(group => <article key={group.title} className="rounded-2xl border border-slate-200 bg-white p-5"><h3 className="font-bold text-teal-800">{group.title}</h3><ul className="mt-4 space-y-3">{group.items.map(item => <li key={item} className="text-sm leading-6 text-slate-600">{item}</li>)}</ul></article>)}</div>
    </div></section>

    <section id="rework" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeading eyebrow="Rework reduction" title="Enter once, reuse many times." text="The target-state model follows an enter-once, reuse-many-times principle. Rework is reduced by preventing incomplete records at entry rather than discovering missing information during dispatch, reconciliation or reporting." />
      <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white"><table className="min-w-[720px] w-full text-left text-sm"><thead className="bg-ink text-white"><tr><th className="px-5 py-4">Rework source</th><th className="px-5 py-4">Target-state control</th></tr></thead><tbody className="divide-y divide-slate-100">{reworkItems.map(item => <tr key={item.source}><td className="px-5 py-4 text-slate-600">{item.source}</td><td className="px-5 py-4 font-semibold text-teal-800">{item.control}</td></tr>)}</tbody></table></div>
      <p className="mt-6 rounded-xl bg-amber-50 p-5 text-sm leading-6 text-amber-950"><strong>Expected operational impact:</strong> fewer duplicate entries, earlier correction of incomplete records and less manual preparation of weekly reporting. No measured time-saving percentage is claimed.</p>
    </div></section>

    <section id="ownership" className="section-space scroll-mt-28 bg-slate-50"><div className="container-shell">
      <SectionHeading eyebrow="Exception management matrix" title="Make the trigger, owner and closure evidence explicit." text="Response times below are proposed operating targets for validation, not evidence of an implemented service level." />
      <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white"><table className="min-w-[1280px] w-full text-left text-xs"><thead className="bg-ink text-white"><tr>{["Exception","Trigger","Owner","Required action","Proposed target","Escalation condition","Closure evidence"].map(item => <th key={item} className="px-4 py-4">{item}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{exceptionRules.map(rule => <tr key={rule.exception}><td className="px-4 py-4 font-bold text-slate-900">{rule.exception}</td><td className="px-4 py-4 leading-5 text-slate-600">{rule.trigger}</td><td className="px-4 py-4 leading-5 text-slate-700">{rule.owner}</td><td className="px-4 py-4 leading-5 text-slate-600">{rule.action}</td><td className="px-4 py-4 leading-5 text-teal-800">{rule.response}</td><td className="px-4 py-4 leading-5 text-slate-600">{rule.escalation}</td><td className="px-4 py-4 leading-5 text-slate-600">{rule.evidence}</td></tr>)}</tbody></table></div>
    </div></section>

    <section id="traceability" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeading eyebrow="Requirements traceability" title="Trace one operating problem through to a measurable control." text="This example shows how a business question becomes a requirement, system behaviour, test and operational KPI." />
      <ol className="mt-10 grid gap-3 lg:grid-cols-4">{traceabilityChain.map(([label,text],index) => <li key={label} className="relative rounded-xl border border-slate-200 bg-white p-5"><p className="text-[10px] font-bold uppercase tracking-[0.14em] text-teal-700">{label}</p><p className="mt-3 text-sm leading-6 text-slate-700">{text}</p>{index < traceabilityChain.length - 1 && <ArrowRightIcon aria-hidden="true" className="absolute -right-4 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-slate-300 lg:block" />}</li>)}</ol>
    </div></section>

    <section id="reporting" className="section-space scroll-mt-28 bg-slate-50"><div className="container-shell">
      <SectionHeading eyebrow="Analytics and management reporting layer" title="Operational and management views reuse the same governed transaction logic." text="The former Warehouse Inventory Reporting case is integrated here as the analytical layer of the WMS. It answers stock, dispatch, reorder and exception questions without creating another operational ledger." />
      <div className="mt-8"><DashboardBrief context={warehouseCase.dashboardContext} /></div>
      <div className="mt-8"><DashboardMockup title="WMS Analytics and Management Reporting Layer" kpis={warehouseCase.kpis} charts={warehouseCase.charts} /></div>
      <p className="mt-5 text-xs leading-5 text-slate-500">All values shown in this reporting prototype are illustrative synthetic data. They are not production results.</p>
    </div></section>

    <section id="uat" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeading eyebrow="UAT and validation" title="Test workflow, controls and reporting together." text="These are planned validation scenarios, not claims of completed production UAT or business sign-off." />
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{uat.map((item,index) => <div key={item} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5"><span className="font-mono text-xs font-bold text-teal-700">UAT-{String(index + 1).padStart(2,"0")}</span><p className="text-sm leading-6 text-slate-700">{item}</p></div>)}</div>
    </div></section>

    <section id="outcome" className="section-space scroll-mt-28 bg-sand"><div className="container-shell">
      <SectionHeading eyebrow="Expected impact" title="A deeper operating model, not a larger claim." text="The prototype demonstrates how workflow, communication, information quality, exception ownership and reporting can be designed around the same transaction source. Expected impact is less rework, clearer status and earlier exception action; no production deployment or quantified saving is claimed." />
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-6"><CheckCircleIcon className="h-6 w-6 text-teal-700" /><h3 className="mt-4 font-bold">What the prototype demonstrates</h3><p className="mt-2 text-sm leading-6 text-slate-600">Workflow optimisation, transaction modelling, quality controls, traceability, exception ownership and reporting reuse.</p></article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6"><ExclamationTriangleIcon className="h-6 w-6 text-amber-600" /><h3 className="mt-4 font-bold">What remains unproven</h3><p className="mt-2 text-sm leading-6 text-slate-600">Production adoption, measured communication reduction, user outcomes, time savings and formal ERP integration.</p></article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6"><CircleStackIcon className="h-6 w-6 text-teal-700" /><h3 className="mt-4 font-bold">Next validation step</h3><p className="mt-2 text-sm leading-6 text-slate-600">Run structured UAT with approved sample transactions, assign proposed exception owners and reconcile reporting to ledger outputs.</p></article>
      </div>
    </div></section>

    <section id="evidence" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeading eyebrow="Supporting evidence" title="Detailed logic remains available without slowing the first read." text="Code, synthetic data and supporting design detail are collapsed by default." />
      <div className="mt-10 space-y-4">
        <EvidenceAccordion title="Ledger actions and stock effects" summary="The controlled action list that drives current-stock calculations."><div className="overflow-x-auto"><table className="min-w-[640px] w-full text-left text-sm"><thead><tr className="border-b border-slate-200 text-slate-500"><th className="pb-3">Action</th><th className="pb-3">Effect</th><th className="pb-3">Control purpose</th></tr></thead><tbody className="divide-y divide-slate-100">{rules.map(([action,effect]) => <tr key={action}><td className="py-3 font-mono text-xs font-bold text-teal-700">{action}</td><td className="py-3 text-slate-600">{action === "Prepared" || action === "Move" ? "0 / balanced" : action === "Outbound" ? "−" : "± based on direction"}</td><td className="py-3 text-slate-600">{effect}</td></tr>)}</tbody></table></div></EvidenceAccordion>
        <EvidenceAccordion title="Reporting SQL" summary={`${warehouseCase.sql.length} queries supporting stock, dispatch, reorder and reconciliation decisions.`}><div className="grid gap-6 xl:grid-cols-2">{warehouseCase.sql.map(item => <SQLBlock key={item.title} {...item} />)}</div></EvidenceAccordion>
        <EvidenceAccordion title="Synthetic reporting tables" summary="Products, stock, orders and transaction examples used by the reporting prototype."><div className="grid gap-6">{warehouseCase.tables.map(table => <DataTable key={table.title} title={table.title} rows={table.rows} maxRows={8} />)}</div></EvidenceAccordion>
        <EvidenceAccordion title="Mixed pallet and serial-number logic" summary="How the model handles several SKUs in one location and unit-level aftersales traceability."><div className="grid gap-6 md:grid-cols-2"><div><h3 className="font-bold">Mixed pallets</h3><p className="mt-2 text-sm leading-6 text-slate-600">A Container_Code groups multiple SKU lines at one controlled Left or Right pallet position. The floor view shows a concise container summary while the detail view preserves SKU-level quantities.</p></div><div><h3 className="font-bold">Serial numbers</h3><p className="mt-2 text-sm leading-6 text-slate-600">Serial capture is required where unit identity supports replacement and repair traceability. Quantity-based stock does not receive unnecessary serial-level complexity.</p></div></div></EvidenceAccordion>
        <EvidenceAccordion title="Future AI assistance" summary="A governed roadmap, not a deployed capability."><p className="text-sm leading-6 text-slate-600">A future AI layer could explain exceptions, suggest missing fields, support document extraction or identify replenishment signals. It would not write directly to calculated views or replace deterministic stock rules.</p><p className="mt-4 rounded-xl bg-violet-50 p-4 text-sm font-bold text-violet-900">Read → suggest → validate → human confirm → transaction ledger</p></EvidenceAccordion>
      </div>
      <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-6 text-slate-600"><strong className="text-slate-900">Data note:</strong> the underlying Google Sheet contains real operational data and is not modified or exposed by this portfolio refactor. Public examples use synthetic identifiers and quantities.</div>
    </div></section>

    <ContactCTA />
  </>;
}
