import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon, CheckCircleIcon } from "@heroicons/react/24/outline";
import type { CaseStudy } from "@/data/types";
import BeforeAfter from "./BeforeAfter";
import ContactCTA from "./ContactCTA";
import DashboardBrief from "./DashboardBrief";
import DashboardMockup from "./DashboardMockup";
import DataTable from "./DataTable";
import DisclaimerBanner from "./DisclaimerBanner";
import EvidenceAccordion from "./EvidenceAccordion";
import JiraStoryCard from "./JiraStoryCard";
import MyContribution from "./MyContribution";
import ProcessMap from "./ProcessMap";
import ProcessFlow from "./ProcessFlow";
import ProjectSnapshot from "./ProjectSnapshot";
import RecommendationCard from "./RecommendationCard";
import RequirementSection from "./RequirementSection";
import SectionHeader from "./SectionHeader";
import SQLBlock from "./SQLBlock";
import StakeholderMatrix from "./StakeholderMatrix";

const Nav = ({ hasOperatingModel }: { hasOperatingModel: boolean }) => <nav aria-label="Case study sections" className="sticky top-[76px] z-30 hidden border-y border-slate-200 bg-white/95 backdrop-blur lg:block"><div className="container-shell flex gap-7 overflow-x-auto py-3 text-xs font-bold text-slate-600 [&_a]:border-b-2 [&_a]:border-transparent [&_a]:pb-1 [&_a:hover]:border-teal-600 [&_a:hover]:text-ink"><a href="#context">Context</a><a href="#contribution">My contribution</a><a href="#analysis">Analysis</a><a href="#solution">Solution</a>{hasOperatingModel && <a href="#operating-model">Operating model</a>}<a href="#requirements">Requirements</a><a href="#process">Process</a><a href="#dashboard">Prototype</a><a href="#uat">UAT</a><a href="#outcome">Outcome</a><a href="#evidence">Evidence</a></div></nav>;

export default function CaseStudyPage({ study }: { study: CaseStudy }) {
  return <>
    <section className="case-hero text-white"><div className="container-shell py-12 sm:py-16"><Link href="/projects" className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 hover:text-white"><ArrowLeftIcon className="h-4 w-4" /> All projects</Link><p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-teal-300">{study.projectType} · {study.domain}</p><h1 className="mt-3 max-w-5xl font-[var(--font-manrope)] text-4xl font-bold tracking-tight sm:text-6xl">{study.title}</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">{study.summary}</p><div className="mt-7 flex flex-wrap gap-2">{study.tools.map(item => <span key={item} className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-slate-200">{item}</span>)}</div></div></section>
    <Nav hasOperatingModel={Boolean(study.operatingModel)} />
    <ProjectSnapshot study={study} />

    <section id="context" className="section-space scroll-mt-28"><div className="container-shell">
      <DisclaimerBanner />
      <div className="mt-12 grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
        <SectionHeader eyebrow="01 · Business context" title="Start with the operating problem" />
        <div className="grid gap-6">
          <div><h3 className="font-bold">Context</h3><p className="mt-2 leading-7 text-slate-600">{study.context}</p></div>
          <div><h3 className="font-bold">Problem statement</h3><p className="mt-2 leading-7 text-slate-600">{study.problem}</p></div>
          <div className="rounded-2xl border-l-4 border-teal-700 bg-slate-50 p-5"><p className="text-xs font-bold uppercase tracking-wider text-slate-500">Analysis objective</p><p className="mt-2 font-semibold leading-7">{study.objective}</p></div>
        </div>
      </div>
    </div></section>

    <section id="contribution" className="pb-16 sm:pb-24 scroll-mt-28"><div className="container-shell"><MyContribution items={study.contribution} /></div></section>

    <section id="analysis" className="section-space scroll-mt-28 bg-slate-50"><div className="container-shell">
      <SectionHeader eyebrow="02 · Analysis and evidence" title="Questions first, tools second" description="The analysis is organised around decisions the business needs to make." />
      <div className="mt-8 grid gap-x-8 md:grid-cols-2">{study.questions.map((question,index) => <div key={question} className="border-t border-slate-300 py-4"><span className="text-xs font-bold text-teal-700">Q{index + 1}</span><p className="mt-2 text-sm font-semibold leading-6">{question}</p></div>)}</div>
      <div className="mt-10 grid gap-x-8 md:grid-cols-3">{study.insights.map(item => <article key={item.title} className="border-t border-teal-600 py-5"><h3 className="font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p></article>)}</div>
    </div></section>

    <section id="solution" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeader eyebrow="03 · Proposed solution" title="A controlled response to the problem" description="Recommendations remain proposals unless supported by evidence of implementation." />
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{study.recommendations.map(item => <RecommendationCard key={item.title} {...item} />)}</div>
    </div></section>

    {study.operatingModel && <section id="operating-model" className="section-space scroll-mt-28 bg-ink text-white"><div className="container-shell">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">Decision and operating model</p>
      <h2 className="mt-3 max-w-4xl font-[var(--font-manrope)] text-3xl font-bold sm:text-4xl">{study.operatingModel.title}</h2>
      <p className="mt-4 max-w-3xl leading-7 text-slate-300">{study.operatingModel.description}</p>
      <div className="mt-9 [&_li]:border-white/10 [&_li]:bg-white/5 [&_p]:text-slate-200 [&_span]:text-teal-300"><ProcessFlow steps={study.operatingModel.steps} /></div>
      <div className="mt-10 grid gap-x-7 md:grid-cols-2 lg:grid-cols-4">{study.operatingModel.controls.map(item => <article key={item.title} className="border-t border-white/20 py-5"><h3 className="font-bold text-teal-300">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{item.text}</p></article>)}</div>
    </div></section>}

    <section id="requirements" className="section-space scroll-mt-28 bg-slate-50"><div className="container-shell">
      <SectionHeader eyebrow="04 · Requirements and business rules" title="Define the outcome, behaviour and quality bar" />
      <div className="mt-8"><RequirementSection groups={study.requirements} /></div>
    </div></section>

    <section id="process" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeader eyebrow="05 · Process improvement" title="Move from friction to a controlled flow" />
      <div className="mt-8"><BeforeAfter before={study.asIs} after={study.toBe} beforeTitle="Current state" afterTitle="Proposed state" /></div>
      <div className="mt-8"><EvidenceAccordion title="View process sequence" summary="A step-by-step comparison of the current and proposed workflow."><ProcessMap asIs={study.asIs} toBe={study.toBe} /></EvidenceAccordion></div>
    </div></section>

    <section id="dashboard" className="section-space scroll-mt-28 bg-slate-50"><div className="container-shell">
      <SectionHeader eyebrow="06 · Reporting prototype" title="Decision-ready reporting, clearly labelled" description="This is a reporting mock-up based on defined KPI logic, not a published Power BI report." />
      <div className="mt-8"><DashboardBrief context={study.dashboardContext} /></div>
      <div className="mt-8"><DashboardMockup title={study.title} kpis={study.kpis} charts={study.charts} /></div>
    </div></section>

    <section id="uat" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeader eyebrow="07 · UAT and validation" title="Define how the prototype should be tested" description="These are planned validation scenarios, not claims of production acceptance." />
      <ol className="mt-8 grid gap-x-8 md:grid-cols-3">{study.uatScenarios.map((item,index) => <li key={item} className="border-t border-slate-300 py-5"><span className="text-xs font-bold text-teal-700">TEST {String(index + 1).padStart(2,"0")}</span><p className="mt-3 text-sm leading-6 text-slate-700">{item}</p></li>)}</ol>
    </div></section>

    {study.ethicalAI && <section className="section-space bg-ink text-white"><div className="container-shell"><SectionHeader eyebrow="Responsible decision support" title="Governance is part of the design" description="The prototype supports human judgement rather than replacing it." /><div className="mt-8 grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">{study.ethicalAI.map(item => <article key={item.title} className="border-t border-white/20 py-5"><h3 className="font-bold text-teal-300">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{item.text}</p></article>)}</div></div></section>}

    <section id="outcome" className="section-space scroll-mt-28 bg-slate-50"><div className="container-shell">
      <SectionHeader eyebrow={`08 · ${study.outcomeLabel}`} title="What the work demonstrates" />
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="border-t-4 border-teal-500 bg-ink p-7 text-white"><p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-300">{study.outcomeLabel}</p><ul className="mt-5 space-y-3">{study.impact.map(item => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-200"><CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" />{item}</li>)}</ul></div>
        <div><h3 className="font-[var(--font-manrope)] text-xl font-bold">Lessons learned</h3><ul className="mt-5 space-y-4">{study.lessons.map(item => <li key={item} className="border-l-2 border-slate-300 pl-4 text-sm leading-6 text-slate-700">{item}</li>)}</ul></div>
      </div>
    </div></section>

    <section id="evidence" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeader eyebrow="09 · Supporting evidence" title="Detail available when needed" description="Full scripts, tables and delivery artefacts are folded so the business story remains easy to scan." />
      <div className="mt-8 space-y-4">
        <EvidenceAccordion title="SQL analysis" summary={`${study.sql.length} decision-focused queries with business questions and logic.`}><div className="grid gap-6 xl:grid-cols-2">{study.sql.map(item => <SQLBlock key={item.title} {...item} />)}</div></EvidenceAccordion>
        <EvidenceAccordion title="Synthetic data tables" summary={`${study.tables.length} connected tables used to demonstrate the analysis.`}><div className="grid gap-6">{study.tables.map(table => <DataTable key={table.title} title={table.title} rows={table.rows} maxRows={8} />)}</div></EvidenceAccordion>
        <EvidenceAccordion title="Proposed stakeholder map" summary="Roles, needs and a proposed engagement approach—not a claim of completed interviews."><StakeholderMatrix stakeholders={study.stakeholders} /></EvidenceAccordion>
        <EvidenceAccordion title="User stories and acceptance criteria" summary={`${study.stories.length} Jira-style stories with prototype-ready acceptance criteria.`}><div className="grid gap-5 lg:grid-cols-2">{study.stories.map(story => <JiraStoryCard key={story.id} story={story} />)}</div></EvidenceAccordion>
      </div>
    </div></section>
    {study.relatedCase && <section className="border-t border-slate-200 bg-teal-50"><div className="container-shell py-10 sm:flex sm:items-center sm:justify-between sm:gap-8"><div><p className="snapshot-label text-teal-800">Related case study</p><h2 className="mt-2 font-[var(--font-manrope)] text-xl font-bold text-teal-950">{study.relatedCase.title}</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-teal-900">{study.relatedCase.description}</p></div><Link href={study.relatedCase.href} className="mt-5 inline-flex shrink-0 items-center text-sm font-bold text-teal-800 hover:text-teal-950 sm:mt-0">View related case <ArrowRightIcon className="ml-2 h-4 w-4" /></Link></div></section>}
    <ContactCTA />
  </>;
}
