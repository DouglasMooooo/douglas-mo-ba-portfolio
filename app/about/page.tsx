import ContactCTA from "@/components/ContactCTA";

export const metadata = {
  title: "About",
  description: "Douglas Mo's path from accounting and commercial operations to warehouse process improvement, business systems and business analysis.",
};

const journey = [
  ["Accounting", "My accounting background taught me to define measures carefully, reconcile differences and design controls around the number."],
  ["Commercial operations", "Overseas finance and commercial work strengthened my ability to connect management reporting, stakeholders and operational follow-up."],
  ["Business analytics", "My postgraduate study helps me translate operating problems into requirements, data logic, reporting and implementation plans."],
  ["Warehouse and process improvement", "Current warehouse exposure helps me test proposed workflows against real constraints, hand-offs, exceptions and information gaps."],
  ["Business systems and BA", "I bring those perspectives together to define workflows, controls, requirements, prototypes and practical validation plans."],
];

const experience = [
  { period: "Jun 2026 — Present", role: "Warehouse Coordinator", organisation: "FoxESS Australia", text: "Supporting ERP and inventory records, stock control, order processing, reconciliation, logistics coordination and workflow visibility." },
  { period: "Sep 2025 — Nov 2025", role: "AI Builder Intern", organisation: "Ausbis Consulting", text: "Supported AI-enabled workflows for document generation, information retrieval, workflow testing and structured business responses." },
  { period: "Jul 2022 — Apr 2024", role: "Overseas Accounting Executive", organisation: "BF Suma Pharmaceuticals", text: "Analysed finance, sales, inventory and commercial data; prepared management reporting; and coordinated across distributors, suppliers and professional advisers." },
  { period: "Jul 2021 — Jul 2022", role: "Accounting Assistant", organisation: "Zhongshan Hengrun Taxation Firm", text: "Supported bookkeeping, reconciliations, invoice review, tax documentation and financial working papers." },
];

const outcomes = [
  ["Forecasting", "Improved reported forecasting accuracy from 70% to 94% through structured analysis and reporting improvements."],
  ["Revenue risk", "Identified approximately USD 1.8 million in revenue at risk through analytical reporting."],
  ["Commercial performance", "Improved reported promotional ROI from 8% to 23% through commercial performance analysis."],
  ["Customer retention", "Improved reported customer retention from 78% to 84% through monitoring and stakeholder follow-up."],
];

const sections = [
  ["What I bring", ["Finance and operational context","Requirements and business rules","Process mapping and gap analysis","Power Query, star-schema modelling, DAX and SQL","KPI governance, reporting prototypes and UAT"]],
  ["How I work", ["Start with the business problem","Clarify definitions and ownership","Separate evidence from assumptions","Make requirements testable","Label prototypes and expected impact honestly"]],
  ["Business domains", ["Warehouse and aftersales","Inventory and replenishment","Commercial and sales reporting","Finance and decision controls","AI-enabled workflow support"]],
  ["Supporting tools", ["Excel and Power BI for controlled analysis and reporting","SQL and Python for data investigation","Process-mapping and delivery tools for requirements, UAT and handover"]],
];

export default function AboutPage() {
  return <>
    <section className="case-hero text-white"><div className="container-shell py-14 sm:py-20"><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">About</p><h1 className="mt-4 max-w-4xl font-[var(--font-manrope)] text-4xl font-bold sm:text-6xl">I connect the number to the process behind it.</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">My background across accounting, commercial operations and warehouse execution helps me translate operational problems into structured requirements, controls and data-driven solutions. My strength is understanding how finance, operations, data, process and systems connect—not treating Power BI or SQL as the outcome by themselves.</p></div></section>

    <section className="section-space"><div className="container-shell">
      <p className="eyebrow">Career journey</p><h2 className="mt-3 font-[var(--font-manrope)] text-3xl font-bold">From financial control to operational change</h2>
      <div className="mt-10 grid border-y border-slate-200 md:grid-cols-2 xl:grid-cols-5">{journey.map(([title,text],index) => <article key={title} className="border-b border-slate-200 py-6 md:px-6 md:odd:border-r xl:border-b-0 xl:border-r xl:first:pl-0 xl:last:border-r-0"><span className="text-xs font-bold text-teal-700">0{index + 1}</span><h3 className="mt-4 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</div>
    </div></section>

    <section className="section-space bg-slate-50"><div className="container-shell">
      <p className="eyebrow">Relevant experience</p><div className="mt-3 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"><h2 className="max-w-2xl font-[var(--font-manrope)] text-3xl font-bold">Experience across finance, commercial operations, retail and warehouse workflows since 2021</h2><p className="text-sm font-semibold text-slate-600">Sydney · Temporary Graduate visa (subclass 485)</p></div>
      <div className="mt-10 grid gap-x-10 md:grid-cols-2">{experience.map(item => <article key={`${item.organisation}-${item.role}`} className="border-t border-slate-300 py-6"><p className="snapshot-label">{item.period}</p><h3 className="mt-3 font-bold">{item.role}</h3><p className="mt-1 text-sm font-semibold text-teal-700">{item.organisation}</p><p className="mt-4 text-sm leading-6 text-slate-600">{item.text}</p></article>)}</div>
      <p className="mt-5 text-xs leading-5 text-slate-500">Additional Australian retail experience: Woolworths Team Member, Feb 2025 — Jun 2026.</p>
    </div></section>

    <section className="section-space"><div className="container-shell">
      <p className="eyebrow">Selected professional outcomes</p><h2 className="mt-3 max-w-3xl font-[var(--font-manrope)] text-3xl font-bold">Evidence from commercial reporting and follow-up</h2>
      <div className="mt-8 grid border-y border-slate-200 md:grid-cols-2 xl:grid-cols-4">{outcomes.map(([label,value]) => <article key={label} className="border-b border-slate-200 py-6 md:px-6 md:odd:border-r xl:border-b-0 xl:border-r xl:first:pl-0 xl:last:border-r-0"><p className="snapshot-label">{label}</p><p className="mt-3 text-sm leading-6 text-slate-700">{value}</p></article>)}</div>
      <p className="mt-5 text-xs leading-5 text-slate-500">These outcomes are based on confidential internal management reporting. Figures are anonymised and rounded, and the underlying commercial records are not published. I can explain the business context, calculation approach and my contribution without disclosing employer-sensitive information.</p>
    </div></section>

    <section className="section-space bg-slate-50"><div className="container-shell">
      <div className="grid gap-x-10 md:grid-cols-2">{sections.map(([title,items]) => <article key={title as string} className="border-t border-slate-300 py-6"><h2 className="font-[var(--font-manrope)] text-xl font-bold">{title}</h2><ul className="mt-5 space-y-3">{(items as string[]).map(item => <li key={item} className="flex gap-3 text-sm text-slate-700"><span className="text-teal-700">—</span>{item}</li>)}</ul></article>)}</div>
      <div className="mt-8 grid gap-6 border-y border-slate-200 py-6 sm:grid-cols-2"><div><p className="snapshot-label">Current location and visa</p><p className="mt-2 text-sm leading-6 text-slate-700">Sydney, NSW · Temporary Graduate visa (subclass 485) holder. Relocation requirements can be discussed directly.</p></div><div><p className="snapshot-label">Languages</p><p className="mt-2 text-sm leading-6 text-slate-700">English, Mandarin and Cantonese.</p></div></div>
    </div></section>
    <ContactCTA />
  </>;
}
