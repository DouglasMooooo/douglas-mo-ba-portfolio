import ContactCTA from "@/components/ContactCTA";

export const metadata = {
  title: "About",
  description: "Douglas Mo's career journey from accounting and commercial operations to business analytics, warehouse controls and process improvement.",
};

const journey = [
  ["Accounting", "I learned to care about definitions, reconciliation, audit trails and the control behind a number."],
  ["Commercial operations", "Working across overseas operations strengthened my ability to translate between stakeholders, commercial priorities and local execution."],
  ["Business analytics", "My postgraduate study added structured analysis, SQL, reporting logic and requirements methods."],
  ["Warehouse and process improvement", "Operational exposure made stock, status, exception and hand-off problems tangible rather than theoretical."],
];

const sections = [
  ["What I bring", ["Finance and operational context","Requirements and business rules","Process mapping and gap analysis","SQL, KPI logic and reporting prototypes","Planned UAT and validation scenarios"]],
  ["How I work", ["Start with the business problem","Clarify definitions and ownership","Separate evidence from assumptions","Make requirements testable","Label prototypes and expected impact honestly"]],
  ["Business domains", ["Warehouse and aftersales","Inventory and replenishment","Commercial and sales reporting","Finance and decision controls"]],
  ["Tools", ["Excel and Google Sheets","SQL","Power BI data modelling and DAX concepts","Process maps","Jira-style stories","Requirements and UAT artefacts"]],
];

export default function AboutPage() {
  return <>
    <section className="case-hero text-white"><div className="container-shell py-14 sm:py-20"><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">About</p><h1 className="mt-4 max-w-4xl font-[var(--font-manrope)] text-4xl font-bold sm:text-6xl">I connect the number to the process behind it.</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">My background spans accounting, overseas commercial operations, business analytics and warehouse processes. That combination shapes how I approach controls, requirements and reporting.</p></div></section>
    <section className="section-space"><div className="container-shell">
      <p className="eyebrow">Career journey</p><h2 className="mt-3 font-[var(--font-manrope)] text-3xl font-bold">From financial control to operational change</h2>
      <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 lg:grid-cols-4">{journey.map(([title,text],index) => <article key={title} className="bg-white p-6"><span className="text-xs font-bold text-teal-700">0{index + 1}</span><h3 className="mt-4 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</div>
    </div></section>
    <section className="section-space bg-slate-50"><div className="container-shell"><div className="grid gap-6 md:grid-cols-2">{sections.map(([title,items]) => <article key={title as string} className="rounded-2xl border border-slate-200 bg-white p-6"><h2 className="font-[var(--font-manrope)] text-xl font-bold">{title}</h2><ul className="mt-5 space-y-3">{(items as string[]).map(item => <li key={item} className="flex gap-3 text-sm text-slate-700"><span className="text-teal-700">—</span>{item}</li>)}</ul></article>)}</div><div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6"><p className="snapshot-label">Current location and mobility</p><p className="mt-2 text-sm leading-6 text-slate-700">Sydney, Australia. Role availability and relocation requirements can be discussed directly.</p></div></div></section>
    <ContactCTA />
  </>;
}
