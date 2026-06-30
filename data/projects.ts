export interface ProjectSummary {
  slug: string;
  title: string;
  domain: string;
  problem: string;
  tools: string[];
  deliverables: string[];
  href: string;
}

export const projects: ProjectSummary[] = [
  { slug: "warehouse-inventory", title: "Warehouse Inventory & Dispatch Analysis", domain: "Operations & supply chain", problem: "Create one view of stock pressure, low-stock SKUs, delayed orders, and dispatch performance.", tools: ["SQL", "Power BI", "Process mapping", "Jira"], deliverables: ["Inventory dashboard", "Reorder logic", "User stories"], href: "/projects/warehouse-inventory" },
  { slug: "sales-retention", title: "Sales Performance & Customer Retention Dashboard", domain: "Commercial & finance", problem: "Replace fragmented sales reporting with clear revenue, margin, retention, and campaign ROI insights.", tools: ["SQL", "DAX", "KPI design", "Stakeholder analysis"], deliverables: ["Executive dashboard", "Churn flags", "Promotion ROI"], href: "/projects/sales-retention" },
  { slug: "retail-replenishment", title: "Retail Replenishment Process Improvement", domain: "Retail operations", problem: "Prioritise shelf replenishment before peak trading periods while controlling waste and task delays.", tools: ["SQL", "Process mapping", "Requirements", "Agile"], deliverables: ["Task dashboard", "Future-state process", "Acceptance criteria"], href: "/projects/retail-replenishment" },
  { slug: "loan-approval", title: "Loan Approval Decision Support Case Study", domain: "Finance & risk", problem: "Support consistent, explainable lending decisions while preserving human review and bias controls.", tools: ["SQL", "Risk rules", "Ethical AI", "Decision support"], deliverables: ["Risk dashboard", "Rule catalogue", "Governance controls"], href: "/projects/loan-approval" },
  { slug: "excel-warehouse-control", title: "Excel-Based Warehouse & Aftersales Inventory Control System", domain: "Warehouse & aftersales operations", problem: "Connect stock movements, locations, mixed pallets, replacement units, repair returns, and limited SN tracking in one lightweight operational control model.", tools: ["Excel", "Process design", "Data modelling", "Operational reporting"], deliverables: ["Transaction ledger", "Warehouse layout", "Inventory dashboard"], href: "/projects/excel-warehouse-control" },
];
