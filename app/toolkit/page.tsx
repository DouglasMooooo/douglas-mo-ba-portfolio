import { CheckCircleIcon } from "@heroicons/react/24/outline";
import SectionHeader from "@/components/SectionHeader";
import SQLBlock from "@/components/SQLBlock";
import KPIBlock from "@/components/KPIBlock";
import ProcessMap from "@/components/ProcessMap";
import RequirementSection from "@/components/RequirementSection";
import JiraStoryCard from "@/components/JiraStoryCard";
import StakeholderMatrix from "@/components/StakeholderMatrix";
import ToolkitNav from "@/components/ToolkitNav";
import { daxExamples, toolkitSQL } from "@/data/toolkitExamples";

export const metadata = { title: "BA Toolkit" };

const checklist = ["Problem Statement", "Current State Analysis", "Future State Process", "Business Requirements", "Functional Requirements", "User Stories", "Acceptance Criteria", "KPI Definitions", "Dashboard Mockup", "Recommendations"];

export default function ToolkitPage() {
  return <>
    <section className="hero-bright text-white">
      <div className="container-shell py-20 sm:py-24">
        <p className="eyebrow text-blue-100">BA toolkit</p>
        <h1 className="mt-4 max-w-4xl font-[var(--font-manrope)] text-4xl font-extrabold sm:text-6xl">The reusable methods behind the case studies.</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-blue-50/90">SQL, Power BI logic, process mapping, requirements, stakeholder analysis, and Agile delivery — shown as working examples rather than a list of keywords.</p>
      </div>
    </section>

    <ToolkitNav mobile />

    <div className="container-shell py-16 sm:py-24">
      <div className="grid items-start gap-10 lg:grid-cols-[220px_minmax(0,1fr)] xl:gap-16">
        <ToolkitNav />

        <div className="min-w-0 space-y-20 sm:space-y-24">
          <section id="sql-skills" className="scroll-mt-32">
            <SectionHeader eyebrow="01 · SQL skills" title="Business questions expressed as clear logic" description="Examples progress from filtering to joins, business rules, data quality, CTEs, windows, and KPI calculations." />
            <div className="mt-10 grid gap-6 xl:grid-cols-2">{toolkitSQL.map(x => <SQLBlock key={x.title} {...x} />)}</div>
          </section>

          <section id="power-bi" className="scroll-mt-32 rounded-3xl bg-sand p-6 sm:p-10">
            <SectionHeader eyebrow="02 · Power BI skills" title="Measures, models, and decision-led design" description="A strong dashboard combines an understandable semantic model with measures that preserve filter context and business meaning." />
            <div className="mt-10 grid gap-5 xl:grid-cols-2">{daxExamples.map(x => <article key={x.title} className="rounded-2xl border border-blue-100 bg-white p-5"><p className="eyebrow">DAX measure</p><h3 className="mt-2 font-bold">{x.title}</h3><pre className="mt-4 overflow-x-auto rounded-xl bg-ink p-4 text-sm leading-6 text-blue-100"><code>{x.code}</code></pre></article>)}</div>
            <div className="mt-10 grid gap-5 xl:grid-cols-3">
              <article className="card p-6"><h3 className="font-bold">Data model</h3><p className="mt-2 text-sm leading-6 text-slate-600">A star schema connects transaction facts such as Sales or Orders to conformed Date, Customer, Product, and Location dimensions.</p></article>
              <article className="card p-6"><h3 className="font-bold">Dashboard principles</h3><p className="mt-2 text-sm leading-6 text-slate-600">Lead with decision KPIs, show trend and target context, make exceptions visible, and keep detail available without crowding the page.</p></article>
              <article className="card p-6"><h3 className="font-bold">Slicers and filters</h3><p className="mt-2 text-sm leading-6 text-slate-600">Use a small set of high-value filters — date, region, status, category — with visible active state and predictable cross-filtering.</p></article>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"><KPIBlock label="Revenue" value="$322.5K" /><KPIBlock label="Margin Rate" value="34.5%" tone="blue" /><KPIBlock label="Delayed Orders" value="46.7%" tone="amber" /><KPIBlock label="Low Stock" value="8 SKUs" tone="violet" /></div>
          </section>

          <section id="process-mapping" className="scroll-mt-32">
            <SectionHeader eyebrow="03 · Process mapping" title="Current state and future state, side by side" />
            <div className="mt-10"><ProcessMap asIs={["Manual export", "Spreadsheet cleaning", "Email clarification", "Static report"]} toBe={["Integrated source", "Governed KPI logic", "Exception workflow", "Decision review"]} /></div>
          </section>

          <section id="requirements" className="scroll-mt-32 rounded-3xl bg-sand p-6 sm:p-10">
            <SectionHeader eyebrow="04 · Requirements documentation" title="Separate the need, behaviour, and quality bar" />
            <div className="mt-10"><RequirementSection groups={[{title:"Business Requirement",items:["The business needs timely visibility of operational exceptions.","Assumption: source data is available daily.","Constraint: phase one uses existing platforms."]},{title:"Functional Requirement",items:["Users can filter exceptions by owner and status.","The system calculates breach status from approved thresholds.","Users can export the action list."]},{title:"Non-Functional Requirement",items:["Dashboard loads within five seconds.","Definitions are traceable to the data dictionary.","Acceptance: reconciles to approved source totals."]}]} /></div>
          </section>

          <section id="jira-agile" className="scroll-mt-32">
            <SectionHeader eyebrow="05 · Jira / Agile" title="A requirement made deliverable" />
            <div className="mt-10 max-w-2xl"><JiraStoryCard story={{id:"BA-101",title:"Operational exception view",epic:"Decision support",story:"As an operations manager, I want exceptions ranked by impact so that the team acts on the most important issues first.",priority:"High",sprint:"Sprint 1",acceptance:["Only open exceptions appear by default","Priority logic matches the approved rule","Owner and due date are visible"],done:"Logic unit-tested, source reconciled, UAT passed, documentation updated."}} /></div>
          </section>

          <section id="stakeholders" className="scroll-mt-32 rounded-3xl bg-sand p-6 sm:p-10">
            <SectionHeader eyebrow="06 · Stakeholder matrix" title="Plan engagement, not just identification" />
            <div className="mt-10"><StakeholderMatrix stakeholders={[{stakeholder:"Executive Sponsor",interest:"High",influence:"High",needs:"Outcome, risk, investment",strategy:"Decision checkpoints"},{stakeholder:"Process Owner",interest:"High",influence:"High",needs:"Control and performance",strategy:"Weekly co-design"},{stakeholder:"Frontline User",interest:"High",influence:"Medium",needs:"Usability and clarity",strategy:"Observation and UAT"},{stakeholder:"Technology",interest:"Medium",influence:"High",needs:"Feasible scope and standards",strategy:"Design review"},{stakeholder:"Finance / Risk",interest:"Medium",influence:"High",needs:"Definitions and controls",strategy:"Formal sign-off"}]} /></div>
          </section>

          <section id="deliverables" className="scroll-mt-32">
            <SectionHeader eyebrow="07 · Deliverables checklist" title="A practical path from ambiguity to action" />
            <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">{checklist.map((item,i) => <div key={item} className="rounded-xl border border-blue-100 bg-white p-4 shadow-sm"><CheckCircleIcon className="h-5 w-5 text-blue-600" /><p className="mt-3 text-sm font-bold">{String(i+1).padStart(2,"0")} · {item}</p></div>)}</div>
          </section>
        </div>
      </div>
    </div>
  </>;
}
