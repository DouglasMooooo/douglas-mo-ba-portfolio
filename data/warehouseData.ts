import type { CaseStudy } from "./types";

export const warehouseProducts = [
  { ProductID: "P001", ProductName: "Hybrid Inverter 5kW", Category: "Inverter", Supplier: "Supplier A", ReorderLevel: 15, UnitCost: 850 },
  { ProductID: "P002", ProductName: "Hybrid Inverter 10kW", Category: "Inverter", Supplier: "Supplier A", ReorderLevel: 10, UnitCost: 1350 },
  { ProductID: "P003", ProductName: "Battery Module 5kWh", Category: "Battery", Supplier: "Supplier B", ReorderLevel: 20, UnitCost: 1200 },
  { ProductID: "P004", ProductName: "Battery Module 10kWh", Category: "Battery", Supplier: "Supplier B", ReorderLevel: 12, UnitCost: 2100 },
  { ProductID: "P005", ProductName: "EV Charger 7kW", Category: "EV Charger", Supplier: "Supplier C", ReorderLevel: 18, UnitCost: 430 },
  { ProductID: "P006", ProductName: "EV Charger 22kW", Category: "EV Charger", Supplier: "Supplier C", ReorderLevel: 8, UnitCost: 760 },
  { ProductID: "P007", ProductName: "Monitoring Dongle", Category: "Accessory", Supplier: "Supplier D", ReorderLevel: 30, UnitCost: 55 },
  { ProductID: "P008", ProductName: "Smart Meter", Category: "Accessory", Supplier: "Supplier D", ReorderLevel: 25, UnitCost: 95 },
  { ProductID: "P009", ProductName: "Mounting Bracket Kit", Category: "Accessory", Supplier: "Supplier E", ReorderLevel: 40, UnitCost: 35 },
  { ProductID: "P010", ProductName: "Battery Cable Set", Category: "Accessory", Supplier: "Supplier E", ReorderLevel: 35, UnitCost: 45 },
  { ProductID: "P011", ProductName: "Single Phase Inverter 6kW", Category: "Inverter", Supplier: "Supplier A", ReorderLevel: 14, UnitCost: 780 },
  { ProductID: "P012", ProductName: "Three Phase Inverter 15kW", Category: "Inverter", Supplier: "Supplier A", ReorderLevel: 6, UnitCost: 1650 },
];
const stockBalanceRows: [string, number, number, number, string][] = [
  ["P001",11,6,1,"Sydney-A1"],["P002",7,4,0,"Sydney-A2"],["P003",24,10,2,"Sydney-B1"],["P004",9,5,1,"Sydney-B2"],["P005",31,8,0,"Sydney-C1"],["P006",5,3,0,"Sydney-C2"],["P007",58,12,3,"Sydney-D1"],["P008",18,6,0,"Sydney-D2"],["P009",72,15,1,"Sydney-E1"],["P010",26,9,0,"Sydney-E2"],["P011",13,5,0,"Sydney-A3"],["P012",4,2,0,"Sydney-A4"]
];
const stockBalance = stockBalanceRows.map(([ProductID, PhysicalStock, FrozenStock, DamagedStock, WarehouseLocation]) => ({
  ProductID,
  PhysicalStock,
  FrozenStock,
  AvailableStock: PhysicalStock - FrozenStock,
  DamagedStock,
  WarehouseLocation,
}));
const orderRows = [
  ["O1001","SolarPro NSW","2026-05-01","2026-05-03","Dispatched","None"],["O1002","GreenGrid Energy","2026-05-02","2026-05-06","Delayed","Stock shortage"],["O1003","BrightHome Solar","2026-05-04","2026-05-05","Dispatched","None"],["O1004","VoltEdge Installers","2026-05-05","2026-05-10","Delayed","Carrier delay"],["O1005","EcoBattery Hub","2026-05-07","2026-05-09","Dispatched","None"],["O1006","Sydney Solar Works","2026-05-08","2026-05-14","Delayed","Picking backlog"],["O1007","Metro Energy Group","2026-05-09","2026-05-11","Dispatched","None"],["O1008","Alpha Installations","2026-05-11","2026-05-15","Delayed","Stock shortage"],["O1009","NorthShore Energy","2026-05-12","2026-05-13","Dispatched","None"],["O1010","PowerPlus AU","2026-05-14","2026-05-19","Delayed","Documentation issue"],["O1011","SolarLink","2026-05-15","2026-05-16","Dispatched","None"],["O1012","FutureVolt","2026-05-16","2026-05-21","Delayed","Carrier delay"],["O1013","EnergyTrade NSW","2026-05-18","2026-05-20","Dispatched","None"],["O1014","SmartHome Power","2026-05-19","2026-05-23","Delayed","Picking backlog"],["O1015","GridPoint Solar","2026-05-21","2026-05-22","Dispatched","None"]
].map(r => ({ OrderID:r[0], Customer:r[1], OrderDate:r[2], DispatchDate:r[3], Status:r[4], DelayReason:r[5] } as Record<string,string>));
const transactions = Array.from({ length: 20 }, (_, i) => {
  const TransactionType = ["Inbound", "Outbound", "Outbound", "Adjustment"][i % 4];
  const adjustmentQuantity = i % 8 === 3 ? 2 : -2;
  const Quantity = TransactionType === "Inbound" ? 20 : TransactionType === "Outbound" ? -(6 + (i % 3)) : adjustmentQuantity;
  return {
    TransactionID: `T${2001 + i}`,
    ProductID: `P${String((i % 12) + 1).padStart(3, "0")}`,
    TransactionDate: `2026-05-${String((i % 20) + 1).padStart(2, "0")}`,
    TransactionType,
    Quantity,
    WarehouseLocation: `Sydney-${String.fromCharCode(65 + (i % 5))}${(i % 4) + 1}`,
    ValidationStatus: "Valid synthetic record",
  };
});

export const warehouseCase: CaseStudy = {
  title: "Analytics and Management Reporting Layer", domain: "Warehouse operations · Inventory management · Dispatch coordination",
  summary: "A consolidated decision-support concept that turns fragmented stock and dispatch records into daily operational priorities for warehouse, sales, and procurement teams.",
  context: "A growing clean-energy warehouse needs better visibility of stock availability, delayed orders, low-stock SKUs, and dispatch performance. Manual checking slows fulfilment and limits reporting visibility.",
  problem: "Warehouse coordinators do not have a consolidated view of Physical, Frozen, Available and damaged stock or consistent dispatch delay reasons. This creates avoidable effort and weak decision support.",
  objective: "Define one shared inventory view, standardise operational measures, and surface exceptions early enough for teams to act.",
  role: "Business analyst and reporting designer",
  projectType: "Portfolio case study",
  dataStatus: "Synthetic dataset",
  tools: ["SQL", "KPI design", "Process mapping", "Reporting prototype"],
  deliverables: ["Inventory reporting prototype", "KPI definitions", "Exception logic", "Requirements and UAT scenarios"],
  contribution: [
    "I defined the business questions for stock pressure, dispatch delay and reorder risk.",
    "I designed the connected product, stock, order and transaction dataset.",
    "I translated inventory and dispatch rules into SQL, KPI definitions and exception views.",
    "I mapped the current and proposed reporting process and documented testable requirements.",
  ],
  dashboardContext: {
    businessQuestion: "Where are stock, dispatch and reorder exceptions concentrated?",
    dataSource: "Synthetic products, stock balance, orders and inventory transactions",
    filters: ["Date", "Category", "Location", "Order status"],
    audience: "Warehouse, operations, sales and procurement teams",
    decision: "Prioritise low-stock items, delayed orders and constrained inventory.",
  },
  uatScenarios: [
    "Verify a SKU below its reorder level appears in the exception list.",
    "Reconcile dashboard stock totals to the synthetic stock balance table.",
    "Confirm delayed-order filters retain the approved delay reason.",
  ],
  outcomeLabel: "Expected impact",
  lessons: [
    "Physical, Frozen, Available and damaged stock need separate definitions before reporting is trusted.",
    "This case is best positioned as the reporting layer that complements the flagship WMS system design.",
  ],
  stakeholders: [
    {stakeholder:"Warehouse Coordinator",interest:"High",influence:"High",needs:"Daily pick, stock and exception view",strategy:"Co-design and daily feedback"},{stakeholder:"Operations Manager",interest:"High",influence:"High",needs:"Service and productivity KPIs",strategy:"Weekly decision review"},{stakeholder:"Sales Team",interest:"High",influence:"Medium",needs:"Reliable order status",strategy:"Exception alerts"},{stakeholder:"Procurement Team",interest:"High",influence:"High",needs:"Reorder signals and lead time",strategy:"Threshold governance"},{stakeholder:"Finance Team",interest:"Medium",influence:"High",needs:"Consistent inventory valuation",strategy:"Definition sign-off"},{stakeholder:"Customer Service",interest:"High",influence:"Medium",needs:"Delay reasons and ETA context",strategy:"Dashboard access"}
  ],
  tables: [{title:"Products",rows:warehouseProducts},{title:"StockBalance",rows:stockBalance},{title:"Orders",rows:orderRows},{title:"InventoryTransactions",rows:transactions}],
  questions: ["Which products are below reorder level?","What is the current available-stock value?","Which orders are delayed and why?","What is average dispatch time?","Which SKUs show high Frozen-stock pressure?"],
  sql: [
    {title:"Low stock alert",question:"Which products are below their agreed reorder level?",code:`SELECT p.ProductID, p.ProductName,\n       s.AvailableStock, p.ReorderLevel\nFROM Products p\nJOIN StockBalance s ON p.ProductID = s.ProductID\nWHERE s.AvailableStock < p.ReorderLevel\nORDER BY (p.ReorderLevel - s.AvailableStock) DESC;`,demonstrates:"JOIN, exception logic and operational prioritisation"},
    {title:"Current stock value",question:"What working capital is held in available stock?",code:`SELECT SUM(s.AvailableStock * p.UnitCost) AS CurrentStockValue\nFROM StockBalance s\nJOIN Products p ON s.ProductID = p.ProductID;`,demonstrates:"KPI calculation and finance alignment"},
    {title:"Delayed order rate",question:"What percentage of orders are delayed?",code:`SELECT ROUND(100.0 * SUM(CASE WHEN Status = 'Delayed' THEN 1 ELSE 0 END)\n       / COUNT(*), 1) AS DelayedOrderRate\nFROM Orders;`,demonstrates:"CASE WHEN and percentage calculation"},
    {title:"Average dispatch time",question:"How long does fulfilment take on average?",code:`SELECT ROUND(AVG(DATEDIFF(day, OrderDate, DispatchDate)), 1)\n       AS AvgDispatchDays\nFROM Orders\nWHERE DispatchDate IS NOT NULL;`,demonstrates:"Date logic and service KPI design"},
    {title:"Top delay reasons",question:"Which root causes create the most delayed orders?",code:`SELECT DelayReason, COUNT(*) AS DelayedOrders\nFROM Orders\nWHERE Status = 'Delayed'\nGROUP BY DelayReason\nORDER BY DelayedOrders DESC;`,demonstrates:"Filtering, grouping and root-cause analysis"},
    {title:"Frozen stock pressure",question:"Which SKUs have the highest share of Physical Stock committed to prepared orders?",code:`SELECT p.ProductName, s.PhysicalStock, s.FrozenStock, s.AvailableStock,\n       ROUND(1.0 * s.FrozenStock / NULLIF(s.PhysicalStock, 0), 2) AS FrozenShare\nFROM StockBalance s\nJOIN Products p ON p.ProductID = s.ProductID\nWHERE s.FrozenStock > s.PhysicalStock * 0.4\nORDER BY FrozenShare DESC;`,demonstrates:"Governed inventory-state logic and divide-by-zero protection"}
  ],
  kpis:[{label:"Current Stock Value",value:"$96.7K",context:"Available stock at unit cost"},{label:"Low Stock SKUs",value:"8",context:"Below reorder threshold"},{label:"Delayed Orders",value:"46.7%",context:"7 of 15 orders"},{label:"Avg Dispatch Time",value:"3.1 days"},{label:"Stock Accuracy Rate",value:"97.2%",context:"Synthetic cycle-count result"}],
  charts:[{title:"Available Stock by Category",data:[{label:"Accessory",value:100},{label:"Inverter",value:48},{label:"EV Charger",value:27},{label:"Battery",value:22}]},{title:"Top Delay Reasons",data:[{label:"Stock shortage",value:100},{label:"Carrier delay",value:100},{label:"Picking backlog",value:100},{label:"Documentation",value:50}]},{title:"Orders by Status",data:[{label:"Dispatched",value:53},{label:"Delayed",value:47}]},{title:"Frozen Share of Physical Stock",data:[{label:"P006",value:60},{label:"P002",value:57},{label:"P004",value:56},{label:"P001",value:55}]}],
  asIs:["Customer order received","Manual stock check","Stock available?","Pick & pack","Dispatch / backorder"], toBe:["Order received","Auto stock validation","Auto reserve stock","Generate pick list","Dashboard update"],
  requirements:[{title:"Business Requirements",items:["Consolidated inventory and dispatch dashboard","Automated low-stock alerts","Visibility of delayed orders and reasons"]},{title:"Functional Requirements",items:["Filter stock by category, location and SKU","Filter orders by date, status and delay reason","Calculate reorder status and delayed-order rate"]},{title:"Non-Functional Requirements",items:["Daily refresh by 7:00am","Readable on standard desktop screens","Shared definitions across operations and finance"]}],
  stories:[
    {id:"WH-101",title:"Low-stock SKU visibility",epic:"Inventory visibility",story:"As a warehouse coordinator, I want low-stock SKUs ranked by shortage so that I can prioritise action.",priority:"High",sprint:"Sprint 1",acceptance:["Available stock is compared with reorder level","Users can filter by location and category"],done:"Prototype logic reconciles to the synthetic source and planned UAT is documented."},
    {id:"WH-102",title:"Delayed order reason dashboard",epic:"Dispatch performance",story:"As an operations manager, I want delay reasons summarised so that I can target root causes.",priority:"High",sprint:"Sprint 1",acceptance:["Delayed rate uses the approved definition","Reasons reconcile to order detail"],done:"KPI logic and drill-down have defined prototype validation checks."},
    {id:"WH-103",title:"Procurement reorder alert",epic:"Inventory visibility",story:"As a buyer, I want a daily alert for breached thresholds so that replenishment starts earlier.",priority:"Medium",sprint:"Sprint 2",acceptance:["Only active SKUs generate alerts","Alert includes supplier and shortage quantity"],done:"Alert rules and an implementation-ready test scenario are documented."},
    {id:"WH-104",title:"Sales dispatch status view",epic:"Dispatch performance",story:"As a salesperson, I want current dispatch status so that customer updates are accurate.",priority:"Medium",sprint:"Sprint 2",acceptance:["Status is searchable by order ID","Last refresh time is visible"],done:"Access assumptions and planned UAT checks are documented."}
  ],
  insights:[{title:"Reorder exposure is concentrated",text:"Eight of twelve SKUs sit below threshold; inverter and high-power charging lines carry the largest service risk."},{title:"Delay reasons are actionable",text:"Stock shortage, carrier delay, and picking backlog each account for two delayed orders, pointing to three distinct response owners."},{title:"Frozen stock changes the picture",text:"P006, P002, P004 and P001 have a high share of Physical Stock committed to prepared orders, so Physical Stock alone can overstate flexibility."}],
  recommendations:[{title:"Standardise stock status logic",text:"Agree Physical, Frozen, Available, Damaged and Reorder definitions across warehouse, sales and finance.",impact:"One trusted operational view"},{title:"Publish a daily dispatch dashboard",text:"Refresh exceptions before the morning warehouse huddle and assign every delay reason an owner.",impact:"Faster decisions"},{title:"Introduce governed reorder alerts",text:"Use thresholds as a first signal, reviewed against supplier lead time and open purchase orders.",impact:"Earlier replenishment"},{title:"Track delay reasons consistently",text:"Use a controlled list with required reason selection when an order breaches target.",impact:"Stronger root-cause analysis"}],
  impact:["Expected reduction in manual stock-checking effort","Improved low-stock visibility","Faster exception prioritisation","Clearer warehouse, sales and procurement communication"], skills:["Problem framing","SQL analysis","KPI definition","Dashboard design","As-Is / To-Be mapping","Requirements elicitation","Jira stories","Stakeholder analysis"]
};
