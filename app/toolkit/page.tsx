import { CheckCircleIcon } from "@heroicons/react/24/outline";
import ContactCTA from "@/components/ContactCTA";
import EvidenceAccordion from "@/components/EvidenceAccordion";
import JiraStoryCard from "@/components/JiraStoryCard";
import ProcessMap from "@/components/ProcessMap";
import RequirementSection from "@/components/RequirementSection";
import SectionHeader from "@/components/SectionHeader";
import SQLBlock from "@/components/SQLBlock";
import { daxExamples, toolkitSQL } from "@/data/toolkitExamples";

export const metadata = {
  title: "Business Analysis Toolkit",
  description: "Business analysis, data and delivery methods covering requirements, process mapping, business rules, reconciliation, exception reporting, UAT and implementation planning.",
};

const groups = [
  {title:"Business analysis toolkit",items:["Requirements documentation","User stories and acceptance criteria","Process mapping","Stakeholder analysis","Business rules","Gap analysis","UAT planning","Requirements traceability"]},
  {title:"Data and reporting toolkit",items:["Data validation","Reconciliation logic","Exception reporting","KPI definitions","SQL analysis","Power BI data modelling concepts","DAX measures","Dashboard design","Data quality controls"]},
  {title:"Delivery toolkit",items:["Jira-style backlog","Prioritisation","UAT scenarios","Change readiness","SOP and user guidance","Implementation roadmap"]},
];

export default function ToolkitPage() {
  return <>
    <section className="case-hero text-white"><div className="container-shell py-14 sm:py-20"><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">Business analysis toolkit</p><h1 className="mt-4 max-w-4xl font-[var(--font-manrope)] text-4xl font-bold sm:text-6xl">Methods I use to make change testable.</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">Requirements, controls, process and data methods presented as reusable evidence—not a beginner SQL tutorial.</p></div></section>

    <section className="section-space"><div className="container-shell"><div className="grid gap-6 lg:grid-cols-3">{groups.map(group => <article key={group.title} className="rounded-2xl border border-slate-200 bg-white p-6"><h2 className="font-[var(--font-manrope)] text-xl font-bold">{group.title}</h2><ul className="mt-5 space-y-3">{group.items.map(item => <li key={item} className="flex gap-3 text-sm text-slate-700"><CheckCircleIcon className="h-5 w-5 shrink-0 text-teal-700" />{item}</li>)}</ul></article>)}</div></div></section>

    <section className="section-space border-y border-slate-200 bg-slate-50"><div className="container-shell">
      <SectionHeader eyebrow="Working examples" title="Business logic with supporting detail" description="The evidence stays folded until a reviewer wants to inspect the method." />
      <div className="mt-8 space-y-4">
        <EvidenceAccordion title="Advanced SQL analysis" summary="Reconciliation, window functions, rolling trends, retention priority and data-quality exceptions."><div className="grid gap-6 xl:grid-cols-2">{toolkitSQL.map(item => <SQLBlock key={item.title} {...item} />)}</div></EvidenceAccordion>
        <EvidenceAccordion title="Reporting model and DAX concepts" summary="Examples of governed measures and Power BI data-modelling concepts, without implying a published report."><div className="grid gap-5 lg:grid-cols-2">{daxExamples.map(item => <article key={item.title} className="rounded-xl border border-slate-200 bg-white p-5"><p className="snapshot-label">DAX concept</p><h3 className="mt-2 font-bold">{item.title}</h3><pre className="mt-4 overflow-x-auto rounded-xl bg-ink p-4 text-sm leading-6 text-slate-200"><code>{item.code}</code></pre></article>)}</div><div className="mt-6 grid gap-4 md:grid-cols-3">{[["Model","Transaction facts connected to Date, Customer, Product and Location dimensions."],["Measure control","Definitions preserve filter context, denominator logic and reconciliation rules."],["Dashboard design","Lead with business questions, exceptions and action owners—not decorative charts."]].map(([title,text]) => <div key={title} className="rounded-xl bg-slate-50 p-5"><h3 className="font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></div>)}</div></EvidenceAccordion>
        <EvidenceAccordion title="Process mapping and gap analysis" summary="A compact current-state to future-state example."><ProcessMap asIs={["Manual export","Spreadsheet cleaning","Email clarification","Static report"]} toBe={["Controlled source","Governed KPI logic","Exception workflow","Decision review"]} /></EvidenceAccordion>
        <EvidenceAccordion title="Requirements structure" summary="Separate the business need, system behaviour and quality expectation."><RequirementSection groups={[{title:"Business requirement",items:["The business needs timely visibility of operational exceptions.","Definitions and ownership must be agreed before reporting."]},{title:"Functional requirement",items:["Users can filter exceptions by owner and status.","The system calculates breach status from approved rules."]},{title:"Non-functional requirement",items:["Definitions are traceable to the data dictionary.","Outputs reconcile to the approved source."]}]} /></EvidenceAccordion>
        <EvidenceAccordion title="User story and UAT-ready acceptance criteria" summary="A delivery artefact showing how a requirement becomes testable."><div className="max-w-2xl"><JiraStoryCard story={{id:"BA-101",title:"Operational exception view",epic:"Decision support",story:"As an operations manager, I want exceptions ranked by impact so that the team can act on the most important issues first.",priority:"High",sprint:"Sprint 1",acceptance:["Only open exceptions appear by default","Priority logic follows the documented rule","Owner and due date are visible"],done:"Logic, reconciliation and planned UAT criteria are documented."}} /></div></EvidenceAccordion>
      </div>
    </div></section>
    <ContactCTA />
  </>;
}
