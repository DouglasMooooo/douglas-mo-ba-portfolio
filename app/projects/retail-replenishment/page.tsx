import CaseStudyPage from "@/components/CaseStudyPage";
import { retailCase } from "@/data/retailData";
export const metadata={title:"Retail Replenishment & Inventory Analysis",description:"Business analysis case study covering replenishment exceptions, inventory rules, process improvement and validation planning."};
export default function Page(){return <CaseStudyPage study={retailCase}/>}
