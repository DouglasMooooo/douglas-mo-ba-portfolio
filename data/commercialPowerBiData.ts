import type { UATScenario } from "@/components/UATTable";

export const businessRequirements = [
  { id: "BR01", title: "Performance visibility", text: "Management needs consistent visibility of revenue, gross profit, gross margin and order activity." },
  { id: "BR02", title: "Target monitoring", text: "Actual performance must be compared with targets by period, region and commercial segment." },
  { id: "BR03", title: "Customer concentration", text: "Management must be able to identify customers representing significant revenue or gross-profit exposure." },
  { id: "BR04", title: "Customer risk", text: "Declining customer activity should become visible before full customer loss occurs." },
  { id: "BR05", title: "Profitability", text: "Revenue growth must be analysed alongside gross margin." },
  { id: "BR06", title: "Drill-down", text: "Users must be able to move from executive KPIs to customer, product and transaction-level evidence." },
];

export const powerQuerySteps = [
  "Raw commercial files",
  "Type validation",
  "Column standardisation",
  "Duplicate and missing-value checks",
  "Customer and product key validation",
  "Calculated business fields",
  "Fact and dimension tables",
  "Power BI semantic model",
];

export const powerQueryControls = [
  "Valid transaction and target dates",
  "Customer IDs matched to approved master data",
  "Product IDs matched to approved master data",
  "Numeric quantity, price and cost fields",
  "Missing cost values surfaced before margin calculation",
  "Duplicate order-line detection",
  "Standardised region names",
  "Blank customer-segment exceptions",
  "Approved delivery-status values",
  "Unmatched master-data records retained as exceptions",
];

export const coreDaxMeasures = [
  { title: "Total Revenue", purpose: "One governed revenue definition across all filter contexts.", code: "Total Revenue =\nSUM(FactSales[Revenue])" },
  { title: "Gross Profit", purpose: "Commercial value after direct product cost.", code: "Gross Profit =\nSUM(FactSales[Gross_Profit])" },
  { title: "Gross Margin %", purpose: "Compare profitability consistently across customers, products and regions.", code: "Gross Margin % =\nDIVIDE(\n    [Gross Profit],\n    [Total Revenue],\n    0\n)" },
  { title: "Order Count", purpose: "Count distinct commercial orders rather than transaction lines.", code: "Order Count =\nDISTINCTCOUNT(FactSales[Order_ID])" },
  { title: "Average Order Value", purpose: "Show order value using the governed revenue and order definitions.", code: "Average Order Value =\nDIVIDE(\n    [Total Revenue],\n    [Order Count],\n    0\n)" },
  { title: "Revenue Target", purpose: "Aggregate targets at their defined period and region grain.", code: "Revenue Target =\nSUM(FactTarget[Revenue_Target])" },
  { title: "Revenue Variance", purpose: "Express the absolute difference between actual revenue and target.", code: "Revenue Variance =\n[Total Revenue] - [Revenue Target]" },
  { title: "Revenue Variance %", purpose: "Normalise target performance for comparison across filter contexts.", code: "Revenue Variance % =\nDIVIDE(\n    [Revenue Variance],\n    [Revenue Target],\n    0\n)" },
];

export const timeDaxMeasures = [
  { title: "Previous Month Revenue", purpose: "Create a comparable prior-period baseline.", code: "Previous Month Revenue =\nCALCULATE(\n    [Total Revenue],\n    DATEADD(DimDate[Date], -1, MONTH)\n)" },
  { title: "MoM Growth %", purpose: "Separate current movement from the previous month using the governed date table.", code: "MoM Growth % =\nDIVIDE(\n    [Total Revenue] - [Previous Month Revenue],\n    [Previous Month Revenue],\n    0\n)" },
  { title: "Rolling 3M Revenue", purpose: "Reduce overreaction to one-month noise and surface sustained movement.", code: "Rolling 3M Revenue =\nCALCULATE(\n    [Total Revenue],\n    DATESINPERIOD(\n        DimDate[Date],\n        MAX(DimDate[Date]),\n        -3,\n        MONTH\n    )\n)" },
];

export const riskTiers = [
  { title: "Growth", text: "Revenue, order frequency or gross profit is improving against the configured comparison period.", tone: "bg-emerald-50 text-emerald-900 border-emerald-200" },
  { title: "Stable", text: "Commercial value and activity remain within the agreed operating range.", tone: "bg-sky-50 text-sky-900 border-sky-200" },
  { title: "Watch", text: "One or more deterioration signals require account-owner review.", tone: "bg-amber-50 text-amber-950 border-amber-200" },
  { title: "High Risk", text: "A high-value relationship meets configured decline, inactivity or delivery-risk rules.", tone: "bg-rose-50 text-rose-950 border-rose-200" },
];

export const dashboardPages = [
  {
    number: "01",
    title: "Executive Overview",
    question: "How is the business performing and where should management look first?",
    kpis: ["Revenue $2.84m", "Gross Profit $0.91m", "Margin 32.1%", "Target −4.6%", "MoM +3.8%", "86 active customers"],
    views: ["Revenue and margin trend", "Revenue by region", "Revenue by category", "Top commercial exceptions"],
    filters: ["Date", "Region", "Customer segment", "Product category", "Account owner"],
    action: "Identify the largest target, margin and customer-risk exceptions before the management review.",
  },
  {
    number: "02",
    title: "Customer Performance",
    question: "Which customer relationships require attention?",
    kpis: ["Customer contribution %", "Revenue at risk", "Days since last order", "Risk tier"],
    views: ["Revenue and gross profit by customer", "Customer revenue trend", "Risk ranking", "Segment contribution"],
    filters: ["Period", "Segment", "Region", "Account owner", "Risk tier"],
    action: "Prioritise high-value deteriorating accounts and assign the next commercial action.",
  },
  {
    number: "03",
    title: "Product & Margin Analysis",
    question: "Which products generate revenue and which create commercial value?",
    kpis: ["Product revenue", "Gross profit", "Gross margin %", "Contribution %"],
    views: ["Volume vs margin", "Category trend", "Low-margin high-revenue exceptions", "Product contribution"],
    filters: ["Period", "Category", "Product group", "Region"],
    action: "Separate volume growth from profitable growth and review pricing, cost or product-mix exceptions.",
  },
  {
    number: "04",
    title: "Performance Exceptions",
    question: "What requires management attention?",
    kpis: ["Regions below target", "High-value customers at risk", "Margin exceptions", "Data-quality exceptions"],
    views: ["Customer decline queue", "Delivery deterioration", "Concentration risk", "Invalid or incomplete records"],
    filters: ["Exception type", "Priority", "Owner", "Status", "Reporting period"],
    action: "Convert reporting exceptions into an owned review queue rather than a passive dashboard observation.",
  },
];

export const qualityControls = [
  { title: "Completeness", text: "Customer, product, date, revenue and cost fields are required at the relevant transaction grain." },
  { title: "Validity", text: "Customer and product identifiers must match approved master data; invalid values remain visible as exceptions." },
  { title: "Consistency", text: "Revenue, gross profit and gross margin are calculated through governed measures reused across pages." },
  { title: "Uniqueness", text: "Duplicate order lines are detected before they reach the semantic model." },
  { title: "Timeliness", text: "Latest refresh date and reporting period are visible so users understand data currency." },
  { title: "Traceability", text: "Executive KPIs can be traced through customer and product context to transaction-level evidence." },
];

export const uatScenarios: UATScenario[] = [
  { id: "UAT-01", scenario: "Revenue filtering", given: "Multiple regions exist in the model.", when: "NSW is selected.", then: "Revenue, margin and customer KPIs update consistently." },
  { id: "UAT-02", scenario: "Target variance", given: "Actual revenue is below the configured target.", when: "The reporting period is selected.", then: "Revenue Variance and Revenue Variance % display negative results." },
  { id: "UAT-03", scenario: "Customer risk", given: "A high-value customer meets configured deterioration rules.", when: "The model refreshes.", then: "The customer appears in the commercial risk view with the correct tier." },
  { id: "UAT-04", scenario: "Drill-through", given: "A customer appears in the risk ranking.", when: "The user drills through.", then: "Transaction evidence reconciles with the aggregated customer KPI." },
  { id: "UAT-05", scenario: "Margin", given: "Valid revenue and cost data exists.", when: "Gross margin is calculated.", then: "The measure reconciles at product, customer and total-business levels." },
];

export const capabilities = [
  { title: "Power Query", text: "Repeatable transformation, validation and exception handling at refresh." },
  { title: "Data modelling", text: "Star schema, explicit fact and dimension grain, and controlled relationships." },
  { title: "DAX", text: "Governed measures, ratios, variance and time intelligence." },
  { title: "Power BI UX", text: "Slicers, drill-through, tooltips and conditional analysis tied to business questions." },
  { title: "Business analysis", text: "Requirements, KPI governance, business rules and planned UAT." },
  { title: "Commercial thinking", text: "Revenue, profitability, customer value, risk and management action." },
];

export const evidencePlaceholders = [
  ["Power Query transformation", "Add a screenshot showing applied steps, typed columns and exception queries."],
  ["Power BI relationship model", "Add the actual Model view showing FactSales, dimensions, targets and relationship direction."],
  ["Executive dashboard", "Add the final Executive Overview screenshot with synthetic data and visible filters."],
  ["Customer analysis", "Add the customer contribution, trend and revenue-at-risk page."],
  ["Product and margin", "Add the product contribution and low-margin exception page."],
  ["Performance exceptions", "Add the prioritised commercial and data-quality exception view."],
  ["Customer drill-through", "Add an individual account page that reconciles to transaction detail."],
  ["Selected DAX measures", "Add a Power BI measure view or DAX Studio excerpt for the final governed measures."],
];
