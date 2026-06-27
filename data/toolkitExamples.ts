import type { SQLExample } from "./types";

export const toolkitSQL: SQLExample[] = [
  {title:"SELECT / WHERE",question:"Which active customers are in East Africa?",code:`SELECT CustomerID, CustomerName, Segment\nFROM Customers\nWHERE Status = 'Active' AND Region = 'East Africa';`,demonstrates:"Targeted record selection and business filters"},
  {title:"JOIN",question:"How much revenue did each customer generate?",code:`SELECT c.CustomerName, SUM(s.Revenue) AS Revenue\nFROM Customers c\nJOIN Sales s ON s.CustomerID = c.CustomerID\nGROUP BY c.CustomerName;`,demonstrates:"Combining transactional and master data"},
  {title:"GROUP BY",question:"How many delayed orders came from each reason?",code:`SELECT DelayReason, COUNT(*) AS Orders\nFROM Orders WHERE Status = 'Delayed'\nGROUP BY DelayReason ORDER BY Orders DESC;`,demonstrates:"Aggregation and root-cause summaries"},
  {title:"CASE WHEN",question:"Which stock items need action?",code:`SELECT ProductID, AvailableStock,\nCASE WHEN AvailableStock < ReorderLevel THEN 'Reorder'\n     ELSE 'Sufficient' END AS StockStatus\nFROM InventoryView;`,demonstrates:"Translating a business rule into logic"},
  {title:"CTE",question:"Which customers have not purchased in 90 days?",code:`WITH LastOrder AS (\n  SELECT CustomerID, MAX(SaleDate) AS LastSaleDate\n  FROM Sales GROUP BY CustomerID\n)\nSELECT * FROM LastOrder\nWHERE LastSaleDate < DATEADD(day, -90, CURRENT_TIMESTAMP);`,demonstrates:"Readable staged analysis"},
  {title:"Window Function",question:"How does each sale rank within its region?",code:`SELECT Region, SaleID, Revenue,\nRANK() OVER (PARTITION BY Region ORDER BY Revenue DESC) AS RevenueRank\nFROM Sales;`,demonstrates:"Ranking without collapsing detail"},
  {title:"Data Quality Check",question:"Where are key order fields missing or duplicated?",code:`SELECT OrderID, COUNT(*) AS RowCount,\nSUM(CASE WHEN Status IS NULL THEN 1 ELSE 0 END) AS MissingStatus\nFROM Orders GROUP BY OrderID\nHAVING COUNT(*) > 1 OR SUM(CASE WHEN Status IS NULL THEN 1 ELSE 0 END) > 0;`,demonstrates:"Completeness and uniqueness controls"},
  {title:"KPI Calculation",question:"What percentage of orders were delayed?",code:`SELECT 100.0 * SUM(CASE WHEN Status = 'Delayed' THEN 1 ELSE 0 END)\n/ NULLIF(COUNT(*), 0) AS DelayedOrderRate\nFROM Orders;`,demonstrates:"Governed metric calculation and safe division"},
];

export const daxExamples = [
  {title:"Total Revenue",code:"Total Revenue = SUM(Sales[Revenue])"},
  {title:"Gross Margin Rate",code:"Gross Margin Rate =\nDIVIDE(\n  SUM(Sales[GrossMargin]),\n  SUM(Sales[Revenue])\n)"},
  {title:"Delayed Order Rate",code:"Delayed Order Rate =\nDIVIDE(\n  COUNTROWS(FILTER(Orders, Orders[Status] = \"Delayed\")),\n  COUNTROWS(Orders)\n)"},
  {title:"Low Stock SKU Count",code:"Low Stock SKU Count =\nCOUNTROWS(\n  FILTER(StockBalance,\n    StockBalance[AvailableStock] < RELATED(Products[ReorderLevel])\n  )\n)"},
];
