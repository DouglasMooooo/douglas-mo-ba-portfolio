export interface ProjectSummary {
  slug: string;
  title: string;
  domain: string;
  problem: string;
  role: string;
  skills: string[];
  outcome: string;
  deliverables: string[];
  href: string;
  featured?: boolean;
}

export const projects: ProjectSummary[] = [
  { slug: "excel-warehouse-control", title: "Lightweight WMS & Aftersales Inventory Control", domain: "Warehouse & aftersales operations", problem: "Fragmented records made physical stock, ERP references, repair returns and exceptions difficult to reconcile.", role: "Business analyst and system designer", skills: ["Process design", "Business rules", "Data modelling"], outcome: "Prototype outcome · one controlled transaction model with traceable stock and exception logic.", deliverables: ["Transaction ledger", "Stock engine", "Warehouse layout", "UAT scenarios"], href: "/projects/excel-warehouse-control", featured: true },
  { slug: "sales-retention", title: "Sales & Customer Retention Analysis", domain: "Commercial & finance", problem: "Separate reports limited visibility of revenue, margin, customer risk and campaign returns.", role: "Business analyst and reporting designer", skills: ["Commercial analysis", "SQL", "KPI design"], outcome: "Prototype outcome · governed measures and a clearer management action view.", deliverables: ["Reporting prototype", "Customer risk logic", "Promotion ROI"], href: "/projects/sales-retention" },
  { slug: "retail-replenishment", title: "Retail Replenishment & Inventory Analysis", domain: "Retail operations", problem: "Reactive shelf replenishment lacked clear priority, ownership and expiry-risk context.", role: "Business analyst and process designer", skills: ["Process mapping", "Priority rules", "UAT"], outcome: "Expected impact · faster response to shelf gaps and clearer shift accountability.", deliverables: ["Priority logic", "Future-state process", "Task prototype"], href: "/projects/retail-replenishment" },
  { slug: "warehouse-inventory", title: "Warehouse Inventory Reporting", domain: "Operations & supply chain", problem: "Stock pressure, reorder risk and dispatch delays were not visible in one reporting view.", role: "Business analyst and reporting designer", skills: ["Inventory analysis", "SQL", "Requirements"], outcome: "Expected impact · earlier exception visibility across warehouse, sales and procurement.", deliverables: ["Reporting prototype", "Reorder logic", "KPI definitions"], href: "/projects/warehouse-inventory" },
  { slug: "loan-approval", title: "Loan Decision Support", domain: "Finance & risk", problem: "Credit triage needed transparent rules without replacing accountable human judgement.", role: "Business analyst and control designer", skills: ["Financial ratios", "Business rules", "Ethical AI"], outcome: "Prototype outcome · explainable risk flags and a controlled manual-review path.", deliverables: ["Decision prototype", "Rule catalogue", "Governance controls"], href: "/projects/loan-approval" },
];
