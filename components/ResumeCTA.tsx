import { DocumentArrowDownIcon } from "@heroicons/react/24/outline";

export default function ResumeCTA({ inverse = false }: { inverse?: boolean }) {
  return <a href="/Douglas-Mo-Resume.pdf" download className={inverse ? "button-secondary border-white/40 bg-white text-ink" : "button-secondary"}><DocumentArrowDownIcon className="mr-2 h-5 w-5" />Download Resume</a>;
}
