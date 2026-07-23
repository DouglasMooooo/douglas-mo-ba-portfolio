import CaseStudyPage from "@/components/CaseStudyPage";
import { salesCase } from "@/data/salesData";
export const metadata={title:"Sales & Customer Retention Analysis",description:"Business analysis case study using customer and sales evidence to define retention priorities and decision-ready reporting."};
export default function Page(){return <CaseStudyPage study={salesCase}/>}
