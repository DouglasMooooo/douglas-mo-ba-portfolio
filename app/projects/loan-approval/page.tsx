import CaseStudyPage from "@/components/CaseStudyPage";
import { loanCase } from "@/data/loanData";
export const metadata={title:"Loan Approval Decision Support"};
export default function Page(){return <CaseStudyPage study={loanCase}/>}
