import CaseStudyPage from "@/components/CaseStudyPage";
import { warehouseCase } from "@/data/warehouseData";
export const metadata={title:"Warehouse Inventory & Dispatch Analysis"};
export default function Page(){return <CaseStudyPage study={warehouseCase}/>}
