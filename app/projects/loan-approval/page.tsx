import CaseStudyPage from "@/components/CaseStudyPage";
import { loanCase } from "@/data/loanData";
export const metadata={title:"Loan Decision Support",description:"Academic-inspired business analysis case study on transparent loan decision rules, data quality, reporting and validation."};
export default function Page(){return <CaseStudyPage study={loanCase}/>}
