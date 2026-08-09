import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeftIcon,
  ArrowTopRightOnSquareIcon,
  CheckCircleIcon,
  CircleStackIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";
import ContactCTA from "@/components/ContactCTA";
import DashboardBrief from "@/components/DashboardBrief";
import DashboardMockup from "@/components/DashboardMockup";
import DataTable from "@/components/DataTable";
import EvidenceAccordion from "@/components/EvidenceAccordion";
import MyContribution from "@/components/MyContribution";
import ProjectEvolution from "@/components/ProjectEvolution";
import ProjectSnapshot from "@/components/ProjectSnapshot";
import PrototypeGallery from "@/components/PrototypeGallery";
import SQLBlock from "@/components/SQLBlock";
import { WorkflowComparison } from "@/components/WmsProcess";
import { warehouseCase } from "@/data/warehouseData";
import {
  communicationReplacements,
  dataModelEntities,
  exceptionRules,
  faultyAsIs,
  faultyToBe,
  informationQuality,
  inventoryRules,
  limitations,
  outboundAsIs,
  outboundToBe,
  projectEvolution,
  prototypeScreenshots,
  rackRules,
  reworkItems,
  transferAsIs,
  transferToBe,
  uatScenarios,
} from "@/data/wmsContent";

const githubRepository = "https://github.com/DouglasMooooo/lightweight-multi-warehouse-wms";

export const metadata: Metadata = {
  title: "Lightweight WMS & Aftersales Inventory Control",
  description: "Business analysis case study showing how warehouse and aftersales workflows were mapped, simplified and translated from an Excel control prototype into a working multi-warehouse WMS prototype with serial tracking, exception handling, audit evidence and ERP-facing integration boundaries.",
  openGraph: {
    title: "Lightweight WMS & Aftersales Inventory Control",
    description: "A BA-led working multi-warehouse WMS prototype with controlled workflows, serial traceability, exception handling and ERP-facing boundaries.",
    url: "/projects/excel-warehouse-control",
    images: [{ url: "/projects/wms/01-operations-dashboard.png", width: 1265, height: 714, alt: "Working multi-warehouse WMS prototype operations dashboard" }],
  },
};

const snapshot = {
  problem: "Repeated entry across email, spreadsheets, WMS and ERP created avoidable manual touchpoints, weak workflow visibility and inconsistent inventory and serial-number traceability.",
  role: "Business Analyst & Prototype Product Owner",
  domain: "Warehouse operations, inventory control, aftersales and ERP-facing process design",
  tools: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Vercel", "Process mapping", "Business rules", "Data modelling", "UAT", "GitHub"],
  deliverables: ["AS-IS and TO-BE workflow design", "Working multi-warehouse WMS prototype", "Inventory and SN data model", "Exception and audit controls", "UAT and test evidence", "Director demo and IT handover"],
  outcomeLabel: "Prototype outcome" as const,
  impact: ["Fewer repeated entries and scans, visible workflow status, exception-driven processing and more reliable inventory and aftersales traceability"],
  projectType: "BA-led working prototype",
  dataStatus: "Public identifiers, operational examples and reporting values are synthetic or sanitised. The prototype is not connected to a production ERP.",
};

const contributions = [
  "Mapped AS-IS warehouse, outbound, transfer and faulty-unit workflows.",
  "Identified repeated entry, repeated scanning, email-based status chasing and reconciliation points.",
  "Designed TO-BE workflows that separate necessary physical confirmation from system automation.",
  "Defined business rules for Physical, Frozen, Available and In-Transit inventory.",
  "Modelled Warehouse, Location, Product, InventoryBalance, SerialNumber, Outbound, Transfer, Repair, Ledger and Audit relationships.",
  "Defined ERP ownership boundaries and WMS execution responsibilities.",
  "Designed exception ownership, validation rules and audit evidence.",
  "Produced user stories, acceptance criteria, UAT scenarios and business-rule tests.",
  "Prepared separate stakeholder and IT handover materials.",
  "Validated the workflow through a working prototype rather than a static diagram only.",
];

const navItems = [
  ["Summary", "summary"], ["Evolution", "evolution"], ["Problem", "problem"], ["BA Role", "role"], ["Process", "process"], ["Prototype", "prototype"], ["Data Model", "data-model"], ["Exceptions", "exceptions"], ["UAT", "uat"], ["Limitations", "limitations"], ["Evidence", "evidence"],
];

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <div className="max-w-3xl"><p className="eyebrow">{eyebrow}</p><h2 className="mt-3 font-[var(--font-manrope)] text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2><p className="mt-4 leading-7 text-slate-600">{text}</p></div>;
}

function ExternalLink({ href, children, primary = false }: { href: string; children: React.ReactNode; primary?: boolean }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={primary ? "button-primary bg-teal-500 text-ink hover:bg-teal-300" : "button-secondary border-white/30 bg-transparent text-white hover:border-white hover:text-white"}>{children}<ArrowTopRightOnSquareIcon className="ml-2 h-4 w-4" /></a>;
}

function RackSummary() {
  return <div className="grid gap-4 sm:grid-cols-2">{rackRules.map((rule) => <article key={rule.rack} className="rounded-xl border border-slate-200 bg-white p-5"><p className="snapshot-label">{rule.rack} location model</p><p className="mt-2 text-xl font-bold">{rule.rows} rows × {rule.columns} columns × L/R</p><p className="mt-2 text-sm text-slate-600">{rule.positions} controlled pallet positions. Rows run bottom to top; columns run left to right. No Middle position.</p></article>)}</div>;
}

export default function ExcelWarehouseControlPage() {
  return <>
    <section id="summary" className="case-hero scroll-mt-28 text-white"><div className="container-shell py-14 sm:py-20">
      <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 hover:text-white"><ArrowLeftIcon className="h-4 w-4" />All projects</Link>
      <p className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-teal-300">Flagship BA case study · Warehouse and aftersales</p>
      <h1 className="mt-4 max-w-5xl font-[var(--font-manrope)] text-4xl font-bold tracking-tight sm:text-6xl">Lightweight WMS &amp; Aftersales Inventory Control</h1>
      <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-200">A BA-led working multi-warehouse WMS prototype that converts fragmented warehouse work into controlled workflows, visible inventory status, serial-number traceability, exception-driven handling and ERP-facing integration boundaries.</p>
      <p className="mt-6 inline-flex rounded-full border border-amber-300/40 bg-amber-300/10 px-3 py-1.5 text-xs font-bold text-amber-100">Working Prototype · Demonstration Evidence · Not Production Deployment</p>
      <div className="mt-8 flex flex-wrap gap-3"><ExternalLink href={githubRepository} primary>View GitHub &amp; Prototype Documentation</ExternalLink><a href="#prototype" className="button-secondary border-white/30 bg-transparent text-white hover:border-white hover:text-white">View prototype evidence ↓</a><a href="#evidence" className="inline-flex min-h-11 items-center px-2 py-3 text-sm font-bold text-teal-200 hover:text-white">View original Excel / BA evidence ↓</a></div>
      <p className="mt-8 max-w-3xl border-l-2 border-teal-400 pl-4 text-sm leading-6 text-slate-300">I analysed fragmented warehouse and aftersales workflows, designed the target operating model and business rules, and translated them into a working multi-warehouse WMS prototype for stakeholder and IT validation.</p>
      <dl className="mt-10 grid border-t border-white/15 sm:grid-cols-2 lg:grid-cols-6">{[
        ["Problem", "Fragmented execution and status chasing"],
        ["Analysis", "AS-IS workflows and control gaps"],
        ["Target state", "Simplified task and status flows"],
        ["Controls", "Inventory, SN and exception rules"],
        ["Prototype", "Working browser-based WMS"],
        ["Business value", "Visible work and auditable movement"],
      ].map(([label, value]) => <div key={label} className="border-b border-white/15 py-4 sm:px-4 sm:odd:border-r lg:border-b-0 lg:border-r lg:first:pl-0 lg:last:border-r-0"><dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-teal-300">{label}</dt><dd className="mt-2 text-xs leading-5 text-slate-300">{value}</dd></div>)}</dl>
    </div></section>

    <nav aria-label="Case study sections" className="sticky top-[65px] z-30 border-y border-slate-200 bg-white/95 backdrop-blur"><div className="container-shell flex gap-6 overflow-x-auto py-3 text-xs font-bold text-slate-600 [scrollbar-width:none] [&_a]:shrink-0 [&_a]:border-b-2 [&_a]:border-transparent [&_a]:pb-1 [&_a:hover]:border-teal-600 [&_a:hover]:text-ink">{navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div></nav>

    <ProjectSnapshot study={snapshot} />

    <section id="evolution" className="section-space scroll-mt-28 bg-slate-50"><div className="container-shell">
      <SectionHeading eyebrow="Project evolution" title="From discovery control to working prototype." text="The spreadsheet prototype was not discarded. It clarified the workflow, transaction fields, stock rules, exception ownership and reporting requirements before the design moved into a working system prototype." />
      <div className="mt-10"><ProjectEvolution items={projectEvolution} /></div>
    </div></section>

    <section id="problem" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeading eyebrow="Business problem" title="The constraint was fragmented work, not only stock visibility." text="Warehouse and aftersales teams had necessary physical tasks mixed with avoidable copying, repeated scans and status chasing. The target state keeps human confirmation where physical evidence matters and lets the system carry the information forward." />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <article className="border-t-2 border-red-500 pt-5"><p className="snapshot-label text-red-700">Current-state friction</p><ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700"><li>Orders and status were repeated across email, spreadsheets and systems.</li><li>Serial evidence could be scanned or searched more than once.</li><li>Stakeholders relied on email, chat or phone for routine status.</li><li>Inventory and ERP differences were discovered late through reconciliation.</li></ul></article>
        <article className="border-t-2 border-emerald-600 pt-5"><p className="snapshot-label text-emerald-700">Target operating principle</p><blockquote className="mt-4 font-[var(--font-manrope)] text-2xl font-bold leading-9">Capture once, validate once, reuse across operations, control and reporting.</blockquote><p className="mt-4 text-sm leading-6 text-slate-600">The target state does not remove necessary warehouse confirmation. It removes repeated entry, repeated scanning and repeated email-based status communication.</p></article>
      </div>
      <div className="mt-12 overflow-x-auto rounded-xl border border-slate-200"><table className="min-w-[720px] w-full text-left text-sm"><thead className="bg-ink text-white"><tr><th className="px-5 py-4">Repeated question</th><th className="px-5 py-4">Shared operational answer</th></tr></thead><tbody className="divide-y divide-slate-100">{communicationReplacements.map(([question, answer]) => <tr key={question}><td className="px-5 py-4 text-slate-600">{question}</td><td className="px-5 py-4 font-semibold text-teal-800">{answer}</td></tr>)}</tbody></table></div>
      <p className="mt-5 text-sm leading-6 text-slate-600">When transaction volume increases, email-based coordination becomes a workflow bottleneck rather than workflow support. Email remains an optional notification channel; the shared status becomes the source of truth.</p>
    </div></section>

    <section id="role" className="section-space scroll-mt-28 bg-slate-50"><div className="container-shell">
      <MyContribution items={contributions} />
      <div className="mt-8 border-l-4 border-blue-500 bg-white p-6"><p className="eyebrow text-blue-700">Technical collaboration</p><p className="mt-3 max-w-4xl text-sm leading-7 text-slate-700">I used AI-assisted development and GitHub-based iteration to translate validated BA requirements into a working prototype. My primary contribution remained process analysis, requirements, business rules, data modelling, exception handling and prototype validation.</p></div>
    </div></section>

    <section id="process" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeading eyebrow="AS-IS and TO-BE process mapping" title="Three workflows show where work is removed, retained or automated." text="Red marks repeated manual work, orange necessary human confirmation, green system automation and blue the ERP/WMS data boundary." />
      <div className="mt-12"><h3 className="font-[var(--font-manrope)] text-2xl font-bold">1. Outbound preparation and dispatch</h3><p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">SN capture is part of preparation. Awaiting Pickup reuses the assigned SN as read-only evidence, while physical stock reduces only after Confirm Dispatch.</p><div className="mt-7"><WorkflowComparison before={outboundAsIs} after={outboundToBe} /></div></div>
      <div className="mt-16 border-t border-slate-200 pt-12"><h3 className="font-[var(--font-manrope)] text-2xl font-bold">2. Inter-warehouse transfer</h3><p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">Automation is not making the second scan faster. It is removing the second scan.</p><div className="mt-6 grid gap-4 sm:grid-cols-2"><div className="rounded-xl bg-red-50 p-5"><p className="snapshot-label text-red-700">Illustrative 100-unit scenario</p><p className="mt-2 text-2xl font-bold text-red-950">Old process ≈ 200 scans</p></div><div className="rounded-xl bg-emerald-50 p-5"><p className="snapshot-label text-emerald-700">Illustrative target process</p><p className="mt-2 text-2xl font-bold text-emerald-950">100 initial SN captures</p></div></div><p className="mt-3 text-xs text-slate-500">Illustrative workflow comparison only; not a measured production KPI.</p><div className="mt-7"><WorkflowComparison before={transferAsIs} after={transferToBe} /></div></div>
      <div className="mt-16 border-t border-slate-200 pt-12"><h3 className="font-[var(--font-manrope)] text-2xl font-bold">3. Faulty-unit receiving</h3><p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">Normal data flows automatically. Human attention is reserved for serials whose original order or replacement relationship cannot be resolved.</p><div className="mt-6 rounded-xl bg-slate-100 p-5"><p className="snapshot-label">Illustrative 50-unit scenario</p><p className="mt-2 font-bold">Old process ≈ 50 individual manual searches · Target process = one batch upload plus exception handling</p><p className="mt-2 text-xs text-slate-500">Illustrative workflow comparison only; not a measured production KPI.</p></div><div className="mt-7"><WorkflowComparison before={faultyAsIs} after={faultyToBe} /></div></div>
    </div></section>

    <section id="prototype" className="section-space scroll-mt-28 bg-slate-50"><div className="container-shell">
      <SectionHeading eyebrow="Working prototype evidence" title="The target state can be explored, not only read." text="Selected screens show how the BA requirements appear as operational queues, controlled preparation, batch validation, inventory states and visible exceptions." />
      <div className="mt-8 flex flex-wrap gap-3"><a href={githubRepository} target="_blank" rel="noopener noreferrer" className="button-primary">Inspect source and prototype documentation<ArrowTopRightOnSquareIcon className="ml-2 h-4 w-4" /></a></div>
      <div className="mt-12"><PrototypeGallery images={prototypeScreenshots} /></div>
    </div></section>

    <section id="data-model" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeading eyebrow="Business rules and data model" title="Model the work, inventory state and control evidence together." text="The conceptual model stays deliberately concise. It shows the entities recruiters need to understand while the repository retains technical schema detail." />
      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">{dataModelEntities.map((group) => <article key={group.group} className="rounded-xl border border-slate-200 bg-white p-5"><p className="snapshot-label text-teal-700">{group.group}</p><ul className="mt-4 space-y-2">{group.items.map((item) => <li key={item} className="font-mono text-xs font-semibold text-slate-700">{item}</li>)}</ul></article>)}</div>
      <div className="mt-12 grid gap-8 lg:grid-cols-2"><article className="border-t-2 border-blue-500 pt-5"><h3 className="font-bold text-blue-950">ERP owns</h3><ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600"><li>Official financial inventory documents</li><li>Commercial order references</li><li>Formal posting and accounting records</li></ul></article><article className="border-t-2 border-teal-600 pt-5"><h3 className="font-bold text-teal-950">WMS owns</h3><ul className="mt-4 grid gap-3 text-sm leading-6 text-slate-600 sm:grid-cols-2"><li>Physical location</li><li>Operational execution</li><li>SN assignment</li><li>Preparation reservations</li><li>Dispatch confirmation</li><li>Transfers and repair receiving</li><li>Operational ledger</li><li>Audit evidence</li></ul></article></div>
      <div className="mt-12 overflow-x-auto rounded-xl border border-slate-200"><table className="min-w-[760px] w-full text-left text-sm"><thead className="bg-ink text-white"><tr><th className="px-5 py-4">Business event</th><th className="px-5 py-4">Inventory rule</th></tr></thead><tbody className="divide-y divide-slate-100">{inventoryRules.map(([event, rule]) => <tr key={event}><td className="px-5 py-4 font-mono text-xs font-bold text-teal-800">{event}</td><td className="px-5 py-4 leading-6 text-slate-600">{rule}</td></tr>)}</tbody></table></div>
      <p className="mt-5 rounded-xl bg-teal-50 p-5 text-sm font-semibold leading-6 text-teal-950">Prepared does not change Physical Stock. It increases Frozen Stock and reduces Available Stock. Confirm Dispatch then reduces Physical Stock and releases the matching Frozen quantity.</p>
    </div></section>

    <section id="exceptions" className="section-space scroll-mt-28 bg-ink text-white"><div className="container-shell">
      <p className="eyebrow text-teal-300">ERP integration and workflow transparency</p><h2 className="mt-3 max-w-4xl font-[var(--font-manrope)] text-3xl font-bold tracking-tight sm:text-4xl">Shared status replaces routine chasing; exceptions receive ownership.</h2><p className="mt-4 max-w-3xl leading-7 text-slate-300">Warehouse, Logistics, Sales, Customer Service, Aftersales and Management can read the same stages: To Prepare, Awaiting Pickup, Outbound, ERP Sync Pending, ERP Issue, Faulty Unit Received, Repair Queue and Transfer In Transit.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{["Users view the same workflow status", "Key events can trigger optional notifications", "Exceptions are routed to an owner", "ERP failures remain in a visible queue"].map((item) => <div key={item} className="border-t border-teal-400/60 py-4 text-sm font-semibold text-slate-200">{item}</div>)}</div>
      <div className="mt-12 overflow-x-auto rounded-xl border border-white/15"><table className="min-w-[1480px] w-full text-left text-xs"><thead className="bg-white/10"><tr><th className="px-4 py-4">Exception</th><th className="px-4 py-4">Trigger</th><th className="px-4 py-4">Owner</th><th className="px-4 py-4">Required action</th><th className="px-4 py-4">Target response</th><th className="px-4 py-4">Escalation condition</th><th className="px-4 py-4">Closure evidence</th></tr></thead><tbody className="divide-y divide-white/10">{exceptionRules.map((rule) => <tr key={rule.exception}><td className="px-4 py-4 font-bold text-teal-200">{rule.exception}</td><td className="px-4 py-4 leading-5 text-slate-300">{rule.trigger}</td><td className="px-4 py-4 leading-5 text-white">{rule.owner}</td><td className="px-4 py-4 leading-5 text-slate-300">{rule.action}</td><td className="px-4 py-4 leading-5 text-slate-300">{rule.targetResponse}</td><td className="px-4 py-4 leading-5 text-slate-300">{rule.escalation}</td><td className="px-4 py-4 leading-5 text-slate-300">{rule.evidence}</td></tr>)}</tbody></table></div>
      <p className="mt-6 text-sm font-bold text-teal-200">Normal data should flow automatically. Human attention should be reserved for exceptions.</p>
    </div></section>

    <section id="uat" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeading eyebrow="UAT and test evidence" title="Validate the final workflow and its inventory effects." text="These acceptance scenarios connect process intent to observable behaviour. Automated test counts are reported only from the current WMS repository validation run." />
      <p className="mt-8 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-900">Verified 2 Aug 2026 · 10 of 10 current automated domain tests passed</p>
      <ol className="mt-10 grid gap-x-8 md:grid-cols-2 lg:grid-cols-4">{uatScenarios.map((item, index) => <li key={item} className="border-t border-slate-300 py-5"><span className="font-mono text-xs font-bold text-teal-700">UAT-{String(index + 1).padStart(2, "0")}</span><p className="mt-3 text-sm leading-6 text-slate-700">{item}</p></li>)}</ol>
    </div></section>

    <section id="limitations" className="section-space scroll-mt-28 bg-slate-50"><div className="container-shell">
      <SectionHeading eyebrow="Limitations and next phase" title="A working prototype is evidence, not a production claim." text="The prototype validates workflows and system behaviour. Production readiness needs a different level of integration, security, operational ownership and evidence." />
      <div className="mt-10 grid gap-4 md:grid-cols-2">{limitations.map((item) => <article key={item} className="flex gap-3 rounded-xl border border-amber-200 bg-white p-5"><ExclamationTriangleIcon className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" /><p className="text-sm leading-6 text-slate-700">{item}</p></article>)}</div>
      <div className="mt-10 grid gap-5 lg:grid-cols-3"><article className="border-t-2 border-teal-600 pt-5"><CheckCircleIcon className="h-6 w-6 text-teal-700" /><h3 className="mt-3 font-bold">Validated through prototype</h3><p className="mt-2 text-sm leading-6 text-slate-600">Workflow transitions, inventory states, serial evidence, queues, exceptions and reporting concepts.</p></article><article className="border-t-2 border-amber-500 pt-5"><ExclamationTriangleIcon className="h-6 w-6 text-amber-600" /><h3 className="mt-3 font-bold">Still requires production proof</h3><p className="mt-2 text-sm leading-6 text-slate-600">Live ERP integration, production adoption, security controls, performance and measured operational outcomes.</p></article><article className="border-t-2 border-blue-500 pt-5"><CircleStackIcon className="h-6 w-6 text-blue-700" /><h3 className="mt-3 font-bold">Next phase</h3><p className="mt-2 text-sm leading-6 text-slate-600">Data migration, security review, formal UAT, production adapter design and assigned IT ownership.</p></article></div>
    </div></section>

    <section id="evidence" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeading eyebrow="Supporting Excel / SQL evidence" title="Discovery artefacts remain available without burying the working prototype." text="The spreadsheet is positioned as the discovery and initial-control layer. Detailed logic is folded by default so the first read stays focused on the BA journey and current prototype." />
      <div className="mt-10 space-y-2">
        <EvidenceAccordion title="Discovery / Initial Control Prototype" summary="How the spreadsheet clarified the ledger fields, movement rules and reporting questions before system prototyping."><p className="text-sm leading-7 text-slate-600">The initial Excel / spreadsheet model served as a controlled discovery artefact. It exposed missing fields, conflicting status definitions, location rules and reconciliation needs. Only synthetic or sanitised examples are shown publicly; company-sensitive records are not published.</p><div className="mt-6 grid gap-5 md:grid-cols-2">{informationQuality.map((group) => <article key={group.title} className="rounded-xl border border-slate-200 p-5"><h3 className="font-bold text-teal-800">{group.title}</h3><ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">{group.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div></EvidenceAccordion>
        <EvidenceAccordion title="Rework removed by design" summary="Repeated entries, searches and reporting preparation mapped to target-state controls."><div className="overflow-x-auto"><table className="min-w-[720px] w-full text-left text-sm"><thead><tr className="border-b border-slate-200"><th className="px-4 py-3">Rework source</th><th className="px-4 py-3">Target-state control</th></tr></thead><tbody className="divide-y divide-slate-100">{reworkItems.map((item) => <tr key={item.source}><td className="px-4 py-4 text-slate-600">{item.source}</td><td className="px-4 py-4 font-semibold text-teal-800">{item.control}</td></tr>)}</tbody></table></div></EvidenceAccordion>
        <EvidenceAccordion title="Location and mixed-pallet rules" summary="Left/Right rack logic and location governance retained from discovery."><RackSummary /><div className="mt-6 grid gap-6 md:grid-cols-2"><div><h3 className="font-bold">Mixed pallets</h3><p className="mt-2 text-sm leading-6 text-slate-600">A Container_Code groups multiple SKU lines at one controlled position while preserving SKU-level quantity detail.</p></div><div><h3 className="font-bold">Serial tracking</h3><p className="mt-2 text-sm leading-6 text-slate-600">Serial evidence is required where unit identity supports outbound, transfer, replacement and repair traceability.</p></div></div></EvidenceAccordion>
        <EvidenceAccordion title="Reporting SQL and reconciled views" summary={`${warehouseCase.sql.length} decision-focused queries supporting stock, dispatch, reorder and reconciliation.`}><div className="grid gap-6 xl:grid-cols-2">{warehouseCase.sql.map((item) => <SQLBlock key={item.title} {...item} />)}</div></EvidenceAccordion>
        <EvidenceAccordion title="Synthetic reporting tables" summary="Connected sample tables demonstrate inventory and dispatch reporting without exposing operational records."><div className="grid gap-6">{warehouseCase.tables.map((table) => <DataTable key={table.title} title={table.title} rows={table.rows} maxRows={8} />)}</div></EvidenceAccordion>
        <EvidenceAccordion title="Management reporting layer" summary="The reporting extension reuses governed transaction logic instead of creating another ledger."><DashboardBrief context={warehouseCase.dashboardContext} /><div className="mt-8"><DashboardMockup title="WMS Analytics and Management Reporting Layer" kpis={warehouseCase.kpis} charts={warehouseCase.charts} /></div><p className="mt-4 text-xs text-slate-500">All reporting values are illustrative synthetic data, not production results.</p></EvidenceAccordion>
      </div>
    </div></section>

    <ContactCTA />
  </>;
}
