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
  repoHref?: string;
  featured?: boolean;
  extension?: boolean;
  prominent?: boolean;
  label?: string;
}

export const projects: ProjectSummary[] = [
  {
    slug: "excel-warehouse-control",
    title: "Lightweight WMS & Aftersales Inventory Control",
    domain: "Business Systems / Business Analysis / Operations",
    problem: "Repeated entry across email, spreadsheets, WMS and ERP created avoidable manual touchpoints, weak workflow visibility and inconsistent inventory and serial-number traceability.",
    role: "Business Analyst & Prototype Product Owner",
    skills: ["Process mapping", "Requirements engineering", "Business rules", "Data modelling", "UAT", "ERP integration design"],
    outcome: "Working prototype · simplified outbound, transfer and faulty-unit receiving workflows with visible status, serial traceability and auditable inventory movements.",
    deliverables: ["AS-IS / TO-BE workflows", "Working WMS prototype", "Business rules and data model", "UAT and test evidence", "Director demo and IT handover"],
    href: "/projects/excel-warehouse-control",
    repoHref: "https://github.com/DouglasMooooo/lightweight-multi-warehouse-wms",
    featured: true,
  },
  { slug: "commercial-performance-power-bi", title: "Commercial Performance & Revenue Risk Dashboard", domain: "BI / Commercial Analytics", problem: "Transaction data did not provide governed, drillable views of revenue, margin, targets, customer risk and management priorities.", role: "Business Analyst with Power BI capability", skills: ["Power Query logic", "Star schema", "DAX definitions"], outcome: "Design outcome · governed KPI logic, commercial exception views and a proposed management reporting experience.", deliverables: ["Transformation design", "Semantic model", "Dashboard page concepts", "UAT"], href: "/projects/commercial-performance-power-bi", prominent: true, label: "Power BI Design Case" },
  { slug: "sales-retention", title: "Sales & Customer Retention Analysis", domain: "Commercial & finance", problem: "Separate reports limited visibility of revenue, margin, customer risk and campaign follow-up.", role: "Business analyst and commercial operating-model designer", skills: ["Commercial analysis", "Decision workflow", "KPI governance"], outcome: "Expected impact · clearer revenue-at-risk prioritisation, ownership and monthly review.", deliverables: ["Customer health logic", "Follow-up queue", "Promotion controls"], href: "/projects/sales-retention" },
  { slug: "retail-replenishment", title: "Retail Replenishment & Inventory Analysis", domain: "Retail operations", problem: "Reactive shelf replenishment lacked clear priority, ownership and expiry-risk context.", role: "Business analyst and process designer", skills: ["Process mapping", "Priority rules", "UAT"], outcome: "Expected impact · faster response to shelf gaps and clearer shift accountability.", deliverables: ["Priority logic", "Future-state process", "Task prototype"], href: "/projects/retail-replenishment" },
  { slug: "loan-approval", title: "Loan Decision Support", domain: "Finance & risk", problem: "Credit triage needed transparent rules, data-quality gates and accountable human review.", role: "Business analyst and governance-control designer", skills: ["Decision rules", "Data quality", "Governance"], outcome: "Prototype outcome · explainable referrals, controlled overrides and an auditable review path.", deliverables: ["Rule catalogue", "Review workflow", "Monitoring controls"], href: "/projects/loan-approval" },
];
