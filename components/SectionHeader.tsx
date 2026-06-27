export default function SectionHeader({ eyebrow, title, description, align = "left" }: { eyebrow?: string; title: string; description?: string; align?: "left" | "center" }) {
  return <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2 className="mt-3 font-[var(--font-manrope)] text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>{description && <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">{description}</p>}</div>;
}
