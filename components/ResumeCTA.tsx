import { DocumentArrowDownIcon } from "@heroicons/react/24/outline";

export const resumeAvailable = false;

export default function ResumeCTA({ inverse = false }: { inverse?: boolean }) {
  if (resumeAvailable) {
    return <a href="/Douglas-Mo-Resume.pdf" download className={inverse ? "button-secondary border-white/40 bg-white text-ink" : "button-secondary"}><DocumentArrowDownIcon className="mr-2 h-5 w-5" />Download Resume</a>;
  }
  return <a href="mailto:d157156@gmail.com?subject=Douglas%20Mo%20Resume%20Request" className={inverse ? "button-secondary border-white/40 bg-white text-ink" : "button-secondary"}><DocumentArrowDownIcon className="mr-2 h-5 w-5" />Request Resume</a>;
}
