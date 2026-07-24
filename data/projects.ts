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
  extension?: boolean;
}

export const projects: ProjectSummary[] = [
  { slug: "excel-warehouse-control", title: "Lightweight WMS & Aftersales Inventory Control", domain: "Warehouse & aftersales operations", problem: "Fragmented records and repeated clarification limited stock control, aftersales traceability and reporting reliability.", role: "Business analyst and operating-model designer", skills: ["Workflow design", "Information controls", "Data modelling"], outcome: "Expected impact · less re-entry, clearer status and exception-driven action from one transaction source.", deliverables: ["Target-state workflow", "Transaction ledger", "Exception matrix", "Reporting layer"], href: "/projects/excel-warehouse-control", featured: true },
  { slug: "warehouse-inventory", title: "Inventory Exception & Management Reporting Layer", domain: "WMS reporting extension", problem: "Operational transaction data needs to become reconciled stock visibility, exception analytics and repeatable weekly reporting.", role: "Business analyst and reporting-layer designer", skills: ["Exception analytics", "KPI governance", "Reconciliation"], outcome: "Prototype outcome · one governed reporting layer for inventory, dispatch and management decisions.", deliverables: ["Inventory views", "Exception reporting", "Management KPIs"], href: "/projects/warehouse-inventory", extension: true },
  { slug: "sales-retention", title: "Sales & Customer Retention Analysis", domain: "Commercial & finance", problem: "Separate reports limited visibility of revenue, margin, customer risk and campaign follow-up.", role: "Business analyst and commercial operating-model designer", skills: ["Commercial analysis", "Decision workflow", "KPI governance"], outcome: "Expected impact · clearer revenue-at-risk prioritisation, ownership and monthly review.", deliverables: ["Customer health logic", "Follow-up queue", "Promotion controls"], href: "/projects/sales-retention" },
  { slug: "retail-replenishment", title: "Retail Replenishment & Inventory Analysis", domain: "Retail operations", problem: "Reactive shelf replenishment lacked clear priority, ownership and expiry-risk context.", role: "Business analyst and process designer", skills: ["Process mapping", "Priority rules", "UAT"], outcome: "Expected impact · faster response to shelf gaps and clearer shift accountability.", deliverables: ["Priority logic", "Future-state process", "Task prototype"], href: "/projects/retail-replenishment" },
  { slug: "loan-approval", title: "Loan Decision Support", domain: "Finance & risk", problem: "Credit triage needed transparent rules, data-quality gates and accountable human review.", role: "Business analyst and governance-control designer", skills: ["Decision rules", "Data quality", "Governance"], outcome: "Prototype outcome · explainable referrals, controlled overrides and an auditable review path.", deliverables: ["Rule catalogue", "Review workflow", "Monitoring controls"], href: "/projects/loan-approval" },
];
