import { BriefcaseIcon, ChartBarIcon, CircleStackIcon, Cog6ToothIcon, CurrencyDollarIcon } from "@heroicons/react/24/outline";
import SectionHeader from "@/components/SectionHeader";
import SkillCard from "@/components/SkillCard";

export const metadata={title:"About"};
const skillGroups=[
  {icon:BriefcaseIcon,title:"Business Analysis",items:["Problem statements and scope","Requirements and acceptance criteria","Stakeholder analysis","As-Is / To-Be mapping"]},
  {icon:CircleStackIcon,title:"Data & Reporting",items:["SQL querying","Power BI and DAX concepts","Data quality checks","KPI definition"]},
  {icon:CurrencyDollarIcon,title:"Finance & Commercial",items:["Margin and ROI analysis","Performance reporting","Decision support","Management insight"]},
  {icon:Cog6ToothIcon,title:"Operations & Supply Chain",items:["Inventory and dispatch","Retail replenishment","Process improvement","Exception management"]},
  {icon:ChartBarIcon,title:"Tools & Delivery",items:["Excel and SQL","Power BI-style design","Jira user stories","Agile delivery thinking"]},
];
export default function AboutPage(){return <><section className="hero-bright text-white"><div className="container-shell py-20"><p className="eyebrow text-blue-100">About Douglas</p><h1 className="mt-4 max-w-3xl font-[var(--font-manrope)] text-4xl font-extrabold sm:text-6xl">Analysis grounded in how businesses actually operate.</h1></div></section><section className="section-space"><div className="container-shell"><div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]"><SectionHeader eyebrow="Professional profile" title="A cross-functional perspective" /><div><p className="text-lg leading-8 text-slate-600">Douglas Mo is a Master of Business Analytics graduate based in Sydney, with experience across accounting, overseas commercial operations, retail operations, warehouse coordination, and data analytics. His portfolio focuses on practical business analysis: identifying operational problems, defining requirements, analysing data, designing dashboards, mapping processes, and recommending improvements.</p><p className="mt-5 leading-7 text-slate-600">That mix creates a useful habit: connect the number on the dashboard to the process, owner, customer, and decision behind it.</p></div></div><div className="mt-20"><SectionHeader eyebrow="Capability map" title="Skills organised around business outcomes" /><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{skillGroups.map(g=><SkillCard key={g.title} {...g}/>)}</div></div></div></section></>}
