import ContactCTA from "@/components/ContactCTA";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Business Analysis Case Studies",
  description: "Business analysis and Power BI case studies covering warehouse operating systems, commercial analytics, customer action, retail replenishment and finance governance.",
};

export default function ProjectsPage() {
  const featured = projects.find(project => project.featured)!;
  const analytical = projects.find(project => project.prominent)!;
  const additional = projects.filter(project => !project.featured && !project.prominent);

  return <>
    <section className="border-b border-slate-200 bg-white">
      <div className="container-shell grid gap-8 py-14 lg:grid-cols-[0.7fr_1.3fr] lg:items-end lg:py-20">
        <div><p className="eyebrow">Project portfolio</p><h1 className="mt-4 font-[var(--font-manrope)] text-4xl font-bold tracking-[-0.035em] sm:text-6xl">Evidence organised around decisions.</h1></div>
        <div className="lg:border-l lg:border-slate-200 lg:pl-10"><p className="max-w-2xl text-lg leading-8 text-slate-600">Two flagship cases show distinct strengths in business systems and Power BI. Supporting cases demonstrate the same discipline across commercial, retail and finance problems.</p><div className="mt-6 flex flex-wrap gap-6 text-sm font-semibold"><a href="#flagships" className="rule-link">Featured cases</a><a href="#additional" className="rule-link">Additional cases</a></div></div>
      </div>
    </section>

    <section id="flagships" className="section-space scroll-mt-24 bg-white">
      <div className="container-shell">
        <div className="flex items-end justify-between border-b border-slate-200 pb-5"><div><p className="eyebrow">Featured case studies</p><h2 className="mt-3 font-[var(--font-manrope)] text-3xl font-bold">Two strengths, one delivery mindset</h2></div></div>
        <div className="mt-3 grid gap-x-12 lg:grid-cols-2"><ProjectCard project={featured} featured /><ProjectCard project={analytical} /></div>
      </div>
    </section>

    <section id="additional" className="section-space scroll-mt-24 border-t border-slate-200 bg-sand">
      <div className="container-shell">
        <p className="eyebrow">Additional case studies</p>
        <h2 className="mt-3 max-w-2xl font-[var(--font-manrope)] text-3xl font-bold">Different domains, consistent BA discipline</h2>
        <div className="mt-8 grid gap-x-10 md:grid-cols-2">{additional.map(project => <ProjectCard key={project.slug} project={project} />)}</div>
      </div>
    </section>
    <ContactCTA />
  </>;
}
