import Link from "next/link";
import { ArrowUpRightIcon, CheckBadgeIcon, EnvelopeIcon, MapPinIcon } from "@heroicons/react/24/outline";
import CopyEmailButton from "@/components/CopyEmailButton";
import ResumeCTA from "@/components/ResumeCTA";

export const metadata = {
  title: "Contact",
  description: "Contact Douglas Mo about Business Analyst, Business Systems Analyst and Operations / Process Analyst opportunities.",
};

const email = "d157156@gmail.com";
const primaryRoles = ["Business Analyst", "Business Systems Analyst", "Operations / Process Analyst"];
const adjacentCapabilities = ["Power BI", "Supply Chain Analytics", "Commercial Analytics"];
const links = [
  {label:"LinkedIn",value:"linkedin.com/in/douglas-mo-67344531b",href:"https://www.linkedin.com/in/douglas-mo-67344531b/"},
  {label:"GitHub",value:"github.com/DouglasMooooo",href:"https://github.com/DouglasMooooo"},
  {label:"Flagship WMS case",value:"Lightweight WMS & Aftersales Inventory Control",href:"/projects/excel-warehouse-control"},
  {label:"Featured Power BI case",value:"Commercial Performance & Revenue Risk Dashboard",href:"/projects/commercial-performance-power-bi"},
  {label:"All case studies",value:"Business analysis projects across operations, commercial and finance domains",href:"/projects"},
];

export default function ContactPage() {
  return <>
    <section className="case-hero text-white"><div className="container-shell py-14 sm:py-20"><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">Contact</p><h1 className="mt-4 max-w-4xl font-[var(--font-manrope)] text-4xl font-bold sm:text-6xl">Let’s discuss the role and the problem to solve.</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">Targeting Business Analyst, Business Systems Analyst and Operations / Process Analyst opportunities, with additional capability across Power BI, supply chain and commercial analytics.</p></div></section>
    <section className="section-space"><div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
      <div><p className="eyebrow">Current status</p><h2 className="mt-3 font-[var(--font-manrope)] text-2xl font-bold">Sydney-based</h2><div className="mt-6 space-y-3 text-sm text-slate-700"><p className="flex items-center gap-3"><MapPinIcon className="h-5 w-5 text-teal-700" />Sydney, NSW</p><p className="flex items-center gap-3"><CheckBadgeIcon className="h-5 w-5 text-teal-700" />Temporary Graduate visa (subclass 485) holder</p><p className="flex items-center gap-3"><EnvelopeIcon className="h-5 w-5 text-teal-700" />Available for relevant analyst opportunities</p></div><p className="mt-5 text-sm leading-6 text-slate-600">Relocation requirements and start-date availability can be discussed directly.</p><p className="mt-8 snapshot-label">Primary positioning</p><div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">{primaryRoles.map(role => <span key={role} className="border-b border-teal-500 pb-1 text-xs font-semibold text-slate-800">{role}</span>)}</div><p className="mt-7 snapshot-label">Adjacent capability</p><div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">{adjacentCapabilities.map(item => <span key={item} className="border-b border-slate-300 pb-1 text-xs font-semibold text-slate-600">{item}</span>)}</div></div>
      <div className="border-y border-slate-200 bg-white py-6 sm:py-8"><p className="snapshot-label">Email</p><a href={`mailto:${email}`} className="mt-2 block text-xl font-bold text-teal-700 hover:text-teal-900">{email}</a><div className="mt-5 flex flex-wrap gap-3"><a href={`mailto:${email}`} className="button-primary">Email me</a><CopyEmailButton email={email} /><ResumeCTA /></div><div className="mt-8 divide-y divide-slate-200 border-t border-slate-200">{links.map(link => <Link key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noreferrer" : undefined} className="group flex items-center justify-between gap-5 py-5"><div><p className="snapshot-label">{link.label}</p><p className="mt-1 text-sm font-semibold text-slate-700">{link.value}</p></div><ArrowUpRightIcon className="h-5 w-5 text-slate-400 group-hover:text-teal-700" /></Link>)}</div></div>
    </div></section>
  </>;
}
