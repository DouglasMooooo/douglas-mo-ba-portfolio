import CaseStudyPage from "@/components/CaseStudyPage";
import { warehouseCase } from "@/data/warehouseData";
export const metadata={title:"Warehouse Inventory Reporting",description:"Business analysis case study focused on inventory visibility, KPI definitions, reconciliation and a warehouse reporting prototype."};
export default function Page(){return <CaseStudyPage study={warehouseCase}/>}
