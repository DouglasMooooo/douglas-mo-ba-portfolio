import Link from "next/link";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChartBarSquareIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";
import ContactCTA from "@/components/ContactCTA";
import DashboardPageCard from "@/components/DashboardPageCard";
import DataModelDiagram from "@/components/DataModelDiagram";
import DaxMeasure from "@/components/DaxMeasure";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import EvidenceAccordion from "@/components/EvidenceAccordion";
import EvidencePlaceholder from "@/components/EvidencePlaceholder";
import ProcessFlow from "@/components/ProcessFlow";
import ProjectSnapshot from "@/components/ProjectSnapshot";
import UATTable from "@/components/UATTable";
import {
  businessRequirements,
  capabilities,
  coreDaxMeasures,
  dashboardPages,
  evidencePlaceholders,
  powerQueryControls,
  powerQuerySteps,
  qualityControls,
  riskTiers,
  timeDaxMeasures,
  uatScenarios,
} from "@/data/commercialPowerBiData";

export const metadata = {
  title: "Commercial Performance & Revenue Risk Dashboard",
  description: "Power BI portfolio case study demonstrating Power Query, DAX, star-schema modelling, commercial KPI governance, customer risk analysis and interactive management reporting.",
};

const snapshot = {
  problem: "Management receives transaction-level information but needs governed customer, product, region, account-owner and period views that explain performance and direct attention.",
  role: "Business Analyst with Power BI capability",
  domain: "Commercial performance, sales, profitability and customer retention",
  tools: ["Power BI report design", "Power Query logic", "DAX definitions", "Excel"],
  deliverables: ["Power Query transformation design", "Star-schema semantic model", "KPI framework", "Executive dashboard concept", "Customer risk analysis", "Product and margin analysis", "Exception reporting", "Drill-through specifications", "UAT scenarios"],
  outcomeLabel: "Expected impact" as const,
  impact: ["A reviewable report design showing how governed commercial data could support consistent KPIs, exception visibility and management prioritisation"],
  projectType: "Power BI report-design case study",
  dataStatus: "Synthetic and anonymised commercial data; no implemented PBIX report or production deployment claimed",
};

const businessQuestions = [
  "Are sales changing because of volume, pricing or customer mix?",
  "Which customers generate the most revenue and gross profit?",
  "Which important customers are reducing their purchasing activity?",
  "Which products generate strong revenue but weak margins?",
  "Which regions are below target?",
  "Where should management focus first?",
];

const drillSteps = ["Executive overview", "Region", "Customer", "Individual account", "Transaction detail"];
const managementLoop = ["Customer and sales data", "Power Query validation", "Governed semantic model", "KPI calculation", "Commercial exception detection", "Management prioritisation", "Account-owner action", "Outcome review and next reporting cycle"];
const expectedBenefits = ["Less manual report preparation", "Consistent KPI definitions", "Earlier visibility of commercial exceptions", "Stronger margin visibility", "Clearer customer-risk prioritisation", "Easier movement from KPI to evidence", "Stronger linkage between reporting and management action"];

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <div className="max-w-3xl"><p className="eyebrow">{eyebrow}</p><h2 className="mt-3 font-[var(--font-manrope)] text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2><p className="mt-4 leading-7 text-slate-600">{text}</p></div>;
}

export default function CommercialPowerBiPage() {
  return <>
    <section className="case-hero text-white"><div className="container-shell py-14 sm:py-20">
      <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 hover:text-white"><ArrowLeftIcon className="h-4 w-4" />All projects</Link>
      <p className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-yellow-300">Power BI Design Case · Commercial analytics</p>
      <h1 className="mt-4 max-w-5xl font-[var(--font-manrope)] text-4xl font-bold tracking-tight sm:text-6xl">Commercial Performance & Revenue Risk Dashboard</h1>
      <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-300">A commercial reporting design that connects business requirements, transformation logic, a star schema, governed DAX measures and proposed decision views.</p>
      <div className="mt-7 flex flex-wrap gap-2">{["Power BI","Power Query","DAX","Data Modelling","Commercial Analytics"].map(item => <span key={item} className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-slate-200">{item}</span>)}</div>
      <p className="mt-7 inline-flex max-w-3xl rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-3 text-sm leading-6 text-amber-100">Dashboard design concept · not an implemented PBIX report. The current evidence covers requirements, transformation logic, model design, DAX definitions, page specifications and UAT using synthetic data.</p>
    </div></section>

    <nav aria-label="Case study sections" className="sticky top-[73px] z-30 hidden border-y border-slate-200 bg-white/95 backdrop-blur lg:block"><div className="container-shell flex gap-6 overflow-x-auto py-3 text-xs font-bold text-slate-600">
      <a href="#problem">Problem</a><a href="#requirements">Requirements</a><a href="#power-query">Power Query</a><a href="#model">Data model</a><a href="#dax">DAX</a><a href="#risk">Customer risk</a><a href="#dashboard-pages">Dashboard</a><a href="#drill-through">Drill-through</a><a href="#uat">UAT</a><a href="#evidence">Evidence</a>
    </div></nav>

    <ProjectSnapshot study={snapshot} />

    <section id="problem" className="section-space scroll-mt-28"><div className="container-shell">
      <DisclaimerBanner />
      <div className="mt-8 grid gap-5 md:grid-cols-2"><article className="border-t-2 border-teal-600 pt-5"><p className="snapshot-label text-teal-700">Current evidence</p><p className="mt-3 text-sm leading-6 text-slate-700">Business requirements, Power Query logic, star-schema design, DAX definitions, customer-risk rules, four proposed report pages, drill-through behaviour and UAT scenarios.</p></article><article className="border-t-2 border-amber-500 pt-5"><p className="snapshot-label text-amber-700">Not currently evidenced</p><p className="mt-3 text-sm leading-6 text-slate-700">A completed PBIX file, genuine Power BI screenshots, published workspace, scheduled refresh or production adoption. No HTML visual is presented as a real Power BI report.</p></article></div>
      <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading eyebrow="Business problem" title="Transaction detail exists. Decision structure does not." text="Management needs to move from order lines to comparable customer, product, region, account-owner and monthly performance views. The design connects those levels through governed measures and drillable evidence." />
        <div className="grid gap-3 sm:grid-cols-2">{businessQuestions.map((question,index) => <article key={question} className="rounded-xl border border-slate-200 bg-white p-5"><span className="text-xs font-bold text-teal-700">Q{String(index + 1).padStart(2,"0")}</span><p className="mt-3 text-sm font-semibold leading-6 text-slate-800">{question}</p></article>)}</div>
      </div>
      <blockquote className="mt-10 rounded-2xl border-l-4 border-teal-700 bg-slate-50 p-6 text-lg font-semibold leading-8 text-slate-800">A static report can explain what happened. The dashboard is designed to help users understand why it happened and where action may be required.</blockquote>
    </div></section>

    <section id="requirements" className="section-space scroll-mt-28 bg-slate-50"><div className="container-shell">
      <SectionHeading eyebrow="Business requirements" title="Six requirements anchor the model and reporting experience." text="The design starts with management decisions, then defines the data, measures and interactions needed to support them." />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{businessRequirements.map(item => <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-6"><p className="font-mono text-xs font-bold text-teal-700">{item.id}</p><h3 className="mt-3 font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p></article>)}</div>
    </div></section>

    <section id="power-query" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeading eyebrow="Power Query transformation design" title="Apply the same controls at every refresh." text="I designed a repeatable Power Query transformation layer so data-quality checks can be applied consistently at refresh rather than manually repeated before each report. Invalid or incomplete rows are specified as exceptions instead of being silently deleted." />
      <div className="mt-10"><ProcessFlow steps={powerQuerySteps} /></div>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{powerQueryControls.map(item => <div key={item} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4"><CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" /><p className="text-sm leading-6 text-slate-700">{item}</p></div>)}</div>
      <p className="mt-6 rounded-xl bg-amber-50 p-5 text-sm leading-6 text-amber-950"><strong>Prototype boundary:</strong> the transformation workflow and checks are designed for a Power BI case study. No automatic enterprise refresh pipeline or production data connection is claimed.</p>
    </div></section>

    <section id="model" className="section-space scroll-mt-28 bg-slate-50"><div className="container-shell">
      <SectionHeading eyebrow="Star-schema semantic model" title="Keep descriptive context separate from commercial transactions." text="The model makes table grain, relationships and filter behaviour visible. Dimensions filter the sales fact in a controlled direction; targets remain at their defined date and region grain." />
      <div className="mt-10"><DataModelDiagram /></div>
    </div></section>

    <section id="dax" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeading eyebrow="KPI governance and DAX measures" title="One definition, reused across every decision view." text="Representative measures demonstrate revenue, profitability, order activity, target variance and time intelligence without turning the page into a formula catalogue." />
      <div className="mt-10 space-y-4">
        <EvidenceAccordion title="Core commercial measures" summary="Revenue, gross profit, margin, order value and target variance." open><div className="grid gap-6 lg:grid-cols-2">{coreDaxMeasures.map(item => <DaxMeasure key={item.title} {...item} />)}</div></EvidenceAccordion>
        <EvidenceAccordion title="Time-intelligence measures" summary="Previous-period comparison and rolling trends for sustained-movement detection."><div className="grid gap-6 lg:grid-cols-2">{timeDaxMeasures.map(item => <DaxMeasure key={item.title} {...item} />)}</div><p className="mt-6 rounded-xl bg-slate-50 p-5 text-sm leading-6 text-slate-700">Time intelligence supports previous-period comparison, short-term trend detection and separation of temporary noise from sustained movement. It depends on a complete, governed DimDate table.</p></EvidenceAccordion>
      </div>
    </div></section>

    <section id="risk" className="section-space scroll-mt-28 bg-ink text-white"><div className="container-shell">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">Customer risk and revenue-at-risk logic</p>
      <h2 className="mt-3 max-w-4xl font-[var(--font-manrope)] text-3xl font-bold sm:text-4xl">Prioritise commercial attention without pretending to predict churn.</h2>
      <p className="mt-4 max-w-3xl leading-7 text-slate-300">Configurable rules combine recent revenue decline, days since last order, lower order frequency, declining gross profit, repeated delivery issues and customer concentration. Thresholds are business rules for review, not claims of universal statistical validity.</p>
      <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{riskTiers.map(item => <article key={item.title} className={`rounded-xl border p-5 ${item.tone}`}><h3 className="font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 opacity-90">{item.text}</p></article>)}</div>
      <div className="mt-9 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6"><p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-300">Prioritisation concept</p><p className="mt-4 font-mono text-xl font-bold">Revenue at Risk = Commercial Value × Risk Indicator</p><p className="mt-3 text-sm leading-6 text-slate-300">This brings a high-value deteriorating customer ahead of a lower-value account showing the same percentage decline.</p></div>
        <div className="rounded-2xl border border-amber-300/20 bg-amber-300/10 p-6"><ExclamationTriangleIcon className="h-6 w-6 text-amber-300" /><p className="mt-4 text-sm leading-6 text-amber-100">Revenue at Risk is used as a prioritisation measure rather than a guaranteed forecast of lost revenue. No predictive accuracy is claimed.</p></div>
      </div>
    </div></section>

    <section id="dashboard-pages" className="section-space scroll-mt-28 bg-slate-50"><div className="container-shell">
      <SectionHeading eyebrow="Dashboard-page concepts" title="Four pages, each built around a management question." text="The values shown below are illustrative synthetic figures. These cards describe intended Power BI layouts and decisions; they are not presented as screenshots of a finished report." />
      <div className="mt-10 grid gap-6 xl:grid-cols-2">{dashboardPages.map(page => <DashboardPageCard key={page.number} {...page} />)}</div>
    </div></section>

    <section id="drill-through" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeading eyebrow="Drill-through and interactive analysis" title="Move from KPI to accountable evidence." text="Each interaction should help the user answer a business question rather than simply make the report more interactive." />
      <div className="mt-10"><ProcessFlow steps={drillSteps} label="Level" /></div>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-bold">Customer detail page</h3><div className="mt-5 grid gap-3 sm:grid-cols-2">{["Historical revenue","Gross profit and margin","Order frequency","Last order date","Recent trend","Product mix","Risk status","Account owner","Transaction evidence"].map(item => <div key={item} className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700">{item}</div>)}</div></article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-bold">Interaction with purpose</h3><ul className="mt-5 space-y-3">{[["Slicers and cross-filtering","Test whether an exception persists by period, region, segment or owner."],["Report-page tooltips","Add context without forcing navigation away from the current question."],["Conditional formatting and Top-N","Direct attention to material variance rather than every record."],["Dynamic titles and hierarchy navigation","Keep the active filter context and level of analysis visible."],["Bookmarks","Support defined review paths where they simplify the management discussion."]].map(([feature,purpose]) => <li key={feature} className="border-l-2 border-teal-600 pl-4"><p className="text-sm font-bold">{feature}</p><p className="mt-1 text-sm leading-6 text-slate-600">{purpose}</p></li>)}</ul></article>
      </div>
    </div></section>

    <section className="section-space bg-sand"><div className="container-shell">
      <SectionHeading eyebrow="Management operating loop" title="Connect reporting to ownership and review." text="The report moves management discussion from “What were sales last month?” toward “What changed, why does it matter, who should act, and what should be reviewed next?”" />
      <div className="mt-10"><ProcessFlow steps={managementLoop} /></div>
    </div></section>

    <section className="section-space"><div className="container-shell">
      <SectionHeading eyebrow="Power BI reporting governance" title="Quality controls remain visible in the reporting design." text="Data quality is not a separate clean-up exercise. It is designed into transformation, measures, refresh context and drill-through." />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{qualityControls.map(item => <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-bold text-teal-800">{item.title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p></article>)}</div>
    </div></section>

    <section id="uat" className="section-space scroll-mt-28 bg-slate-50"><div className="container-shell">
      <SectionHeading eyebrow="UAT scenarios" title="Test measures, filters, rules and drill-through together." text="These scenarios define intended prototype behaviour. They do not claim completed production UAT or stakeholder sign-off." />
      <div className="mt-10"><UATTable scenarios={uatScenarios} /></div>
    </div></section>

    <section className="section-space"><div className="container-shell">
      <SectionHeading eyebrow="What this demonstrates" title="Power BI capability connected to business analysis." text="The case makes the full chain visible: raw data → transformation → model → measures → interaction → management action." />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{capabilities.map(item => <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6"><ChartBarSquareIcon className="h-6 w-6 text-yellow-600" /><h3 className="mt-4 font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p></article>)}</div>
    </div></section>

    <section className="section-space bg-ink text-white"><div className="container-shell">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">Expected outcome</p>
      <h2 className="mt-3 max-w-4xl font-[var(--font-manrope)] text-3xl font-bold sm:text-4xl">A governed Power BI decision-support model, not a larger claim.</h2>
      <p className="mt-4 max-w-3xl leading-7 text-slate-300">This prototype demonstrates how fragmented commercial reporting can be redesigned into a governed Power BI decision-support model.</p>
      <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{expectedBenefits.map(item => <div key={item} className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-5"><CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" /><p className="text-sm leading-6 text-slate-200">{item}</p></div>)}</div>
      <p className="mt-7 text-sm leading-6 text-slate-400">These are expected benefits of the proposed design, not measured production outcomes. No deployment, management adoption, realised revenue improvement or time saving is claimed.</p>
    </div></section>

    <section id="evidence" className="section-space scroll-mt-28"><div className="container-shell">
      <SectionHeading eyebrow="Evidence placeholders" title="Real Power BI assets can be added without inventing screenshots." text="The structure is ready for genuine screenshots once the PBIX report and final synthetic-data views are available." />
      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{evidencePlaceholders.map(([title,description]) => <EvidencePlaceholder key={title} title={title} description={description} />)}</div>
      <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
        <p className="eyebrow">Evidence to be added</p>
        <h3 className="mt-3 font-[var(--font-manrope)] text-2xl font-bold">Replace placeholders without redesigning the case.</h3>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">The finished evidence layer will use the same card structure for genuine Power BI outputs. Until those assets exist, placeholders remain visibly labelled and no screenshot is implied.</p>
        <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">{["Power Query applied-step evidence","Star-schema Model view","Actual dashboard pages","Customer drill-through behaviour","Selected DAX measures"].map(item => <div key={item} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4"><CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" /><p className="text-sm font-semibold leading-6 text-slate-700">{item}</p></div>)}</div>
      </div>
      <div className="mt-10 rounded-2xl border border-teal-200 bg-teal-50 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6"><div><p className="text-sm font-bold text-teal-900">Related commercial operating-model case</p><p className="mt-2 text-sm leading-6 text-teal-900">Sales & Customer Retention focuses on account ownership, follow-up actions and the commercial review cycle; this case focuses on BI architecture, DAX and interactive reporting.</p></div><Link href="/projects/sales-retention" className="mt-5 inline-flex shrink-0 items-center text-sm font-bold text-teal-800 hover:text-teal-950 sm:mt-0">View related case <ArrowRightIcon className="ml-2 h-4 w-4" /></Link></div>
    </div></section>
    <ContactCTA />
  </>;
}
