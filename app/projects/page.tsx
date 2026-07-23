import ContactCTA from "@/components/ContactCTA";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Business Analysis Case Studies",
  description: "Five business analysis case studies covering warehouse systems, commercial reporting, retail replenishment, inventory reporting and finance decision controls.",
};

export default function ProjectsPage() {
  const [featured, ...additional] = projects;
  return <>
    <section className="case-hero text-white"><div className="container-shell py-14 sm:py-20"><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">Project portfolio</p><h1 className="mt-4 max-w-3xl font-[var(--font-manrope)] text-4xl font-bold sm:text-6xl">Business problems, controls and decisions.</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">Each case starts with the operating problem and my contribution. Technical evidence is available without dominating the story.</p></div></section>
    <section className="section-space"><div className="container-shell"><p className="eyebrow">Featured case study</p><div className="mt-6"><ProjectCard project={featured} featured /></div></div></section>
    <section className="section-space border-t border-slate-200 bg-slate-50"><div className="container-shell"><p className="eyebrow">Additional case studies</p><h2 className="mt-3 font-[var(--font-manrope)] text-3xl font-bold">Different domains, consistent BA discipline</h2><div className="mt-8 grid gap-6 md:grid-cols-2">{additional.map(project => <ProjectCard key={project.slug} project={project} />)}</div></div></section>
    <ContactCTA />
  </>;
}
