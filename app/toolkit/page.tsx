import Link from "next/link";
import { ArrowRightIcon, CheckCircleIcon } from "@heroicons/react/24/outline";
import ContactCTA from "@/components/ContactCTA";
import EvidenceAccordion from "@/components/EvidenceAccordion";
import JiraStoryCard from "@/components/JiraStoryCard";
import ProcessFlow from "@/components/ProcessFlow";
import RequirementSection from "@/components/RequirementSection";
import SectionHeader from "@/components/SectionHeader";
import SQLBlock from "@/components/SQLBlock";
import { daxExamples, toolkitSQL } from "@/data/toolkitExamples";
import { informationQuality, traceabilityChain } from "@/data/wmsContent";

export const metadata = {
  title: "Business Analysis Toolkit",
  description: "Business analysis capability across workflow design, business rules, traceability, information quality, reconciliation, exception ownership, KPI governance, UAT and implementation planning.",
};

const capabilities = [
  {title:"Workflow analysis",text:"Map hand-offs, clarification loops, re-entry, delays and control points before proposing a future state."},
  {title:"Business rules",text:"Turn operating expectations into explicit actions, conditions, field requirements and status effects."},
  {title:"Requirements traceability",text:"Connect business problems to requirements, stories, acceptance criteria, UAT tests and operational KPIs."},
  {title:"Information-quality controls",text:"Define completeness, validity, consistency, uniqueness and timeliness at field and workflow level."},
  {title:"Reconciliation",text:"Compare transaction, operational and reporting totals with traceable variance explanations."},
  {title:"Exception management",text:"Define triggers, priority, ownership, response targets, escalation and closure evidence."},
  {title:"KPI governance",text:"Document calculation, source, filter context, owner, frequency and decision supported."},
  {title:"UAT",text:"Test positive, negative, boundary, reconciliation and workflow-closure scenarios."},
  {title:"Process ownership",text:"Make responsibility and decision rights visible across cross-functional hand-offs."},
  {title:"Implementation planning",text:"Sequence prototype validation, data preparation, change readiness, SOPs and system integration."},
];

const implementationSteps = ["Confirm scope and owners","Map current workflow","Define requirements and rules","Prepare data and prototype","Run planned UAT","Assess change readiness","Prioritise implementation roadmap","Monitor exceptions and adoption"];
const powerBiCapabilities = ["Power Query","Data transformation","Star schema","DAX","Time intelligence","KPI governance","Drill-through","Exception reporting","BI UAT"];
const powerBiFlow = ["Raw data","Power Query","Star-schema model","DAX measures","Dashboard","Drill-through","Business action"];

export default function ToolkitPage() {
  return <>
    <section className="case-hero text-white"><div className="container-shell py-14 sm:py-20"><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">Business analysis toolkit</p><h1 className="mt-4 max-w-4xl font-[var(--font-manrope)] text-4xl font-bold sm:text-6xl">Methods for making workflow and information reliable.</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">A capability-led toolkit for analysing work, defining controls and making proposed change testable. Technical examples remain supporting evidence, not the centre of the portfolio.</p></div></section>

    <section className="section-space"><div className="container-shell">
      <p className="eyebrow">Capability map</p><h2 className="mt-3 max-w-3xl font-[var(--font-manrope)] text-3xl font-bold">From problem framing to controlled delivery</h2>
      <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-5">{capabilities.map((item,index) => <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5"><span className="text-xs font-bold text-teal-700">{String(index + 1).padStart(2,"0")}</span><h3 className="mt-4 font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p></article>)}</div>
    </div></section>

    <section className="section-space border-y border-slate-200 bg-white"><div className="container-shell">
      <p className="eyebrow">Power BI &amp; Data Modelling</p><h2 className="mt-3 max-w-3xl font-[var(--font-manrope)] text-3xl font-bold">Reporting architecture connected to a business decision</h2>
      <p className="mt-4 max-w-3xl leading-7 text-slate-600">A concise capability view showing how raw commercial data becomes governed measures, interactive evidence and management action. The detailed technical implementation sits in the dedicated Power BI case study.</p>
      <div className="mt-8 flex flex-wrap gap-2">{powerBiCapabilities.map(item => <span key={item} className="rounded-full bg-yellow-50 px-3 py-2 text-xs font-bold text-yellow-900">{item}</span>)}</div>
      <div className="mt-8"><ProcessFlow steps={powerBiFlow} /></div>
      <Link href="/projects/commercial-performance-power-bi" className="mt-8 inline-flex items-center text-sm font-bold text-teal-700 hover:text-teal-900">View the Power BI case study <ArrowRightIcon className="ml-2 h-4 w-4" /></Link>
    </div></section>

    <section className="section-space border-y border-slate-200 bg-slate-50"><div className="container-shell">
      <SectionHeader eyebrow="Working examples" title="Evidence available when a reviewer wants the detail" description="The sections below stay collapsed so the page reads as a professional capability summary rather than a training notebook." />
      <div className="mt-8 space-y-4">
        <EvidenceAccordion title="Requirements traceability" summary="One complete chain from a business problem to an operational KPI."><ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">{traceabilityChain.map(([label,text],index) => <li key={label} className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-[10px] font-bold uppercase tracking-[0.14em] text-teal-700">{String(index + 1).padStart(2,"0")} · {label}</p><p className="mt-3 text-sm leading-6 text-slate-700">{text}</p></li>)}</ol></EvidenceAccordion>

        <EvidenceAccordion title="Information-quality control design" summary="Completeness, validity, consistency, uniqueness and timeliness translated into operational controls."><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">{informationQuality.map(group => <article key={group.title} className="rounded-xl border border-slate-200 bg-white p-5"><h3 className="font-bold text-teal-800">{group.title}</h3><ul className="mt-4 space-y-3">{group.items.map(item => <li key={item} className="flex gap-2 text-sm leading-6 text-slate-600"><CheckCircleIcon className="mt-1 h-4 w-4 shrink-0 text-teal-700" />{item}</li>)}</ul></article>)}</div></EvidenceAccordion>

        <EvidenceAccordion title="Exception ownership pattern" summary="A repeatable operating model for moving from a detected issue to evidenced closure."><div className="[&_li]:bg-slate-50"><ProcessFlow steps={["Detect trigger","Assign priority and owner","Set target response","Complete required action","Escalate when condition is met","Record closure evidence"]} /></div></EvidenceAccordion>

        <EvidenceAccordion title="Requirements structure" summary="Separate the business need, system behaviour and quality expectation."><RequirementSection groups={[{title:"Business requirement",items:["The business needs timely visibility of operational exceptions.","Definitions and ownership must be agreed before reporting."]},{title:"Functional requirement",items:["Users can filter exceptions by owner and status.","The system calculates breach status from approved rules."]},{title:"Non-functional requirement",items:["Definitions are traceable to the data dictionary.","Outputs reconcile to the approved source."]}]} /></EvidenceAccordion>

        <EvidenceAccordion title="User story and UAT-ready acceptance criteria" summary="A delivery artefact showing how a requirement becomes testable."><div className="max-w-2xl"><JiraStoryCard story={{id:"BA-101",title:"Operational exception view",epic:"Decision support",story:"As an operations manager, I want exceptions ranked by impact so that the team can act on the most important issues first.",priority:"High",sprint:"Sprint 1",acceptance:["Only open exceptions appear by default","Priority logic follows the documented rule","Owner and due date are visible","Closure evidence is retained"],done:"Logic, reconciliation and planned UAT criteria are documented."}} /></div></EvidenceAccordion>

        <EvidenceAccordion title="Advanced SQL business logic" summary="Reconciliation, window functions, rolling trends, retention priority and data-quality exceptions."><div className="grid gap-6 xl:grid-cols-2">{toolkitSQL.map(item => <SQLBlock key={item.title} {...item} />)}</div></EvidenceAccordion>

        <EvidenceAccordion title="KPI governance and reporting-model concepts" summary="Governed measures and Power BI data-modelling concepts, without implying a published report."><div className="grid gap-5 lg:grid-cols-2">{daxExamples.map(item => <article key={item.title} className="rounded-xl border border-slate-200 bg-white p-5"><p className="snapshot-label">DAX concept</p><h3 className="mt-2 font-bold">{item.title}</h3><pre className="mt-4 overflow-x-auto rounded-xl bg-ink p-4 text-sm leading-6 text-slate-200"><code>{item.code}</code></pre></article>)}</div><div className="mt-6 grid gap-4 md:grid-cols-3">{[["Definition","Document formula, grain, exclusions and business owner."],["Reconciliation","Tie the measure to an approved source and explain variances."],["Decision use","Lead with exceptions, action owners and the decision supported."]].map(([title,text]) => <div key={title} className="rounded-xl bg-slate-50 p-5"><h3 className="font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></div>)}</div></EvidenceAccordion>

        <EvidenceAccordion title="Implementation planning" summary="A proposed path from scope to monitored operating change."><ProcessFlow steps={implementationSteps} /></EvidenceAccordion>
      </div>
    </div></section>
    <ContactCTA />
  </>;
}
