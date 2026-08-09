export type ProcessKind = "manual" | "human" | "automation" | "system";

export interface WmsProcessStep {
  title: string;
  kind: ProcessKind;
  detail?: string;
}

export interface WmsWorkflow {
  title: string;
  description: string;
  steps: WmsProcessStep[];
}

export const projectEvolution = [
  { title: "Operational problem", text: "Observed repeated entry, scanning, status chasing and reconciliation across warehouse and aftersales work." },
  { title: "Excel control prototype", text: "Used a shadow-control model to clarify fields, movement logic, locations and reporting needs." },
  { title: "Process and rules", text: "Separated necessary physical confirmation from avoidable manual administration." },
  { title: "Data and exceptions", text: "Defined inventory states, serial traceability, ownership boundaries and failure handling." },
  { title: "Working WMS prototype", text: "Translated the validated design into testable multi-warehouse workflows." },
  { title: "Demo and handover", text: "Prepared stakeholder demonstration material and an IT-facing handover package." },
];

export const outboundAsIs: WmsWorkflow = {
  title: "AS-IS outbound",
  description: "Order information is repeatedly copied and status is communicated outside the operational record.",
  steps: [
    { title: "Receive email / ERP work order", kind: "manual" },
    { title: "Enter the order into a spreadsheet", kind: "manual" },
    { title: "Prepare label information manually", kind: "manual" },
    { title: "Locate stock and scan SN", kind: "human" },
    { title: "Email stakeholders with status", kind: "manual" },
    { title: "Copy or re-enter data into WMS / ERP", kind: "manual" },
  ],
};

export const outboundToBe: WmsWorkflow = {
  title: "TO-BE outbound",
  description: "One preparation confirmation creates the reservation, shared status and evidence used through dispatch.",
  steps: [
    { title: "ERP order enters WMS", kind: "system" },
    { title: "System creates To Prepare task", kind: "automation" },
    { title: "Operator selects location and scans/uploads SN", kind: "human" },
    { title: "Operator confirms preparation", kind: "human" },
    { title: "WMS validates SN, freezes stock, creates Pickup Code and sets Awaiting Pickup", kind: "automation" },
    { title: "Authorised users view current status", kind: "automation" },
    { title: "Operator confirms dispatch once after pickup", kind: "human" },
    { title: "WMS posts ledger and audit evidence", kind: "automation" },
    { title: "ERP write-back is queued; failures become exceptions", kind: "system" },
  ],
};

export const transferAsIs: WmsWorkflow = {
  title: "AS-IS transfer",
  description: "The same serial evidence is collected twice around the ERP approval boundary.",
  steps: [
    { title: "Create transfer request in WMS", kind: "human" },
    { title: "First manual SN scan/upload", kind: "human" },
    { title: "WMS sends request to ERP", kind: "system" },
    { title: "ERP transfer approval", kind: "system" },
    { title: "Return to WMS and search for the order", kind: "manual" },
    { title: "Second manual SN scan/upload", kind: "manual" },
    { title: "WMS writes back to ERP again", kind: "system" },
  ],
};

export const transferToBe: WmsWorkflow = {
  title: "TO-BE transfer",
  description: "One serial capture and one Transfer ID remain authoritative through approval, transit and receipt.",
  steps: [
    { title: "Create Transfer", kind: "human" },
    { title: "One necessary SN scan/upload", kind: "human" },
    { title: "System validates and groups SN", kind: "automation" },
    { title: "Transfer ID is reused through ERP approval", kind: "system" },
    { title: "Status changes to In Transit / Destination Awaiting Receipt", kind: "automation" },
    { title: "Destination warehouse confirms receipt", kind: "human" },
  ],
};

export const faultyAsIs: WmsWorkflow = {
  title: "AS-IS faulty receiving",
  description: "Staff use the serial number to search and then re-enter the same reference chain.",
  steps: [
    { title: "Receive faulty unit", kind: "human" },
    { title: "Enter SN into spreadsheet", kind: "manual" },
    { title: "Use SN to find ERP order number", kind: "manual" },
    { title: "Re-enter ERP order and SN into WMS", kind: "manual" },
    { title: "Write back to ERP", kind: "system" },
  ],
};

export const faultyToBe: WmsWorkflow = {
  title: "TO-BE faulty receiving",
  description: "History resolution is automatic; operators handle the physical receipt and unresolved exceptions.",
  steps: [
    { title: "Operator scans or uploads SN", kind: "human" },
    { title: "System searches WMS history", kind: "automation" },
    { title: "System resolves original ERP SH/reference", kind: "system" },
    { title: "System identifies SKU, model and replacement relationship", kind: "automation" },
    { title: "System routes the unit to Repair location", kind: "automation" },
    { title: "Operator handles unresolved exceptions only", kind: "human" },
    { title: "ERP update is queued", kind: "system" },
  ],
};

export const communicationReplacements = [
  ["Is the order ready?", "To Prepare / Awaiting Pickup status"],
  ["Where is the stock?", "Warehouse and Location record"],
  ["Which unit was prepared?", "Read-only assigned serial evidence"],
  ["Has the customer collected it?", "Outbound status and Pickup Code"],
  ["Has the faulty unit returned?", "Faulty Unit Received / Repair Queue"],
  ["Did ERP accept the update?", "ERP Sync Pending / ERP Issue"],
  ["What requires attention today?", "Owned exception queue"],
];

export const informationQuality = [
  { title: "Completeness", items: ["Required fields vary by workflow and status.", "Preparation requires exact SN evidence for serial-tracked products.", "Missing references remain visible exceptions rather than silent gaps."] },
  { title: "Validity", items: ["SKU, warehouse and location must match controlled master data.", "Quantity and serial count must match the required order quantity.", "State transitions reject invalid evidence."] },
  { title: "Consistency", items: ["Prepared does not change Physical Stock. It increases Frozen Stock and reduces Available Stock.", "Dispatch reduces Physical and releases the matching Frozen quantity.", "Available Stock always equals Physical Stock minus Frozen Stock across operational and reporting views."] },
  { title: "Uniqueness", items: ["Duplicate SN assignment is rejected.", "One operation ID groups related ledger and audit evidence.", "Business references remain traceable across workflows."] },
  { title: "Timeliness", items: ["Ageing queues surface unresolved preparation, ERP and repair work.", "Exceptions support proposed escalation thresholds.", "Users act from current status rather than stale email threads."] },
  { title: "Traceability", items: ["Retain SH, Pickup Code, Transfer ID and source operation.", "Link SN, product, location and condition changes.", "Adjustments require reason, actor and audit evidence."] },
];

export const reworkItems = [
  { source: "Entering one order into email, spreadsheet, WMS and ERP", control: "ERP-facing order import and one controlled workflow" },
  { source: "Rescanning SN at pickup", control: "Dispatch reuses SN assigned during preparation" },
  { source: "Searching for current status", control: "Shared operational stage and evidence" },
  { source: "Maintaining a second stock balance", control: "Physical, Frozen, Available and In-Transit balances" },
  { source: "Individually searching faulty-unit history", control: "Batch SN validation with exception routing" },
  { source: "Recleaning data before reporting", control: "Ledger-backed reporting views" },
];

export const traceabilityChain: [string, string][] = [
  ["Business problem", "Staff repeatedly ask whether replacement units have been prepared, collected and returned."],
  ["Business requirement", "The business needs visible status across the replacement-and-return journey."],
  ["Functional requirement", "The WMS must link preparation, dispatch and faulty receiving to the same business references."],
  ["Business rule", "Prepared leaves Physical unchanged, increases Frozen and reduces Available. Dispatch reduces Physical and releases the matching Frozen quantity; unresolved returns remain exceptions."],
  ["User story", "As an aftersales coordinator, I want to see unresolved faulty-unit returns so that I can follow up the right cases."],
  ["Acceptance criterion", "An expected return without a matching receiving event appears in the exception view."],
  ["UAT test", "Create the outbound event, verify the open exception, then receive the matching SN and verify closure."],
  ["Operational KPI", "Open faulty-unit returns by ageing band."],
];

export interface ExceptionRule {
  exception: string;
  trigger: string;
  owner: string;
  action: string;
  targetResponse: string;
  escalation: string;
  evidence: string;
}

export const exceptionRules: ExceptionRule[] = [
  { exception: "Invalid or unknown SN", trigger: "Serial is absent or not eligible for the workflow", owner: "Warehouse operator", action: "Correct the scan or route for review", targetResponse: "Same day · proposed SLA", escalation: "Still unresolved at shift handover", evidence: "Validated SN or documented exception" },
  { exception: "Wrong SKU or location", trigger: "Serial/product/location conflicts with the order or master data", owner: "Warehouse supervisor", action: "Verify physical stock and master data", targetResponse: "Same day · proposed SLA", escalation: "Dispatch or receipt is blocked", evidence: "Corrected authoritative record" },
  { exception: "Duplicate SN assignment", trigger: "Serial is already reserved, outbound or in another open movement", owner: "Inventory controller", action: "Resolve the conflicting operation", targetResponse: "Same day · proposed SLA", escalation: "A second operation remains blocked", evidence: "One active assignment" },
  { exception: "Missing ERP reference", trigger: "Workflow requires an SH or transfer reference that cannot be resolved", owner: "Requesting operations team", action: "Provide or validate the reference", targetResponse: "Next business day · proposed SLA", escalation: "Open beyond configurable threshold", evidence: "Valid linked business reference" },
  { exception: "Insufficient available inventory", trigger: "Requested quantity exceeds Physical minus Frozen", owner: "Warehouse coordinator", action: "Change source stock or escalate shortage", targetResponse: "Same day · proposed SLA", escalation: "Customer commitment is at risk", evidence: "Valid reservation or approved exception" },
  { exception: "ERP sync failure", trigger: "Queued adapter action returns failed or retry status", owner: "IT integration owner", action: "Retry or investigate without reversing physical evidence", targetResponse: "Configurable threshold", escalation: "Retry limit reached", evidence: "Synced job or approved reconciliation" },
  { exception: "Faulty unit unresolved", trigger: "Original SH/replacement history cannot be resolved from SN", owner: "Aftersales coordinator", action: "Review only the unresolved row", targetResponse: "Next business day · proposed SLA", escalation: "Age exceeds configurable threshold", evidence: "Linked history or approved manual classification" },
  { exception: "Transfer receipt mismatch", trigger: "Destination receipt differs from dispatched serial set", owner: "Destination warehouse supervisor", action: "Recount and resolve the difference", targetResponse: "Same day · proposed SLA", escalation: "Mismatch remains after recount", evidence: "Matched receipt or documented variance" },
  { exception: "Inventory reconciliation issue", trigger: "Balance view does not reconcile to controlled ledger", owner: "Inventory controller", action: "Trace operation IDs and authorised adjustments", targetResponse: "Next business day · proposed SLA", escalation: "Difference remains unexplained", evidence: "Reconciled balance and audit trail" },
  { exception: "Historical baseline unavailable", trigger: "Reliable opening ledger is not available for the reporting period", owner: "Reporting owner", action: "Show unavailable instead of inventing a trend", targetResponse: "Before report release", escalation: "Metric is requested without a valid baseline", evidence: "Validated baseline or explicit unavailable state" },
];

export const inventoryRules = [
  ["Opening / Inbound", "Increase Physical at the confirmed destination location."],
  ["Prepared", "Physical Stock stays unchanged. Frozen Stock increases and Available Stock decreases by the prepared quantity."],
  ["Confirm Dispatch", "Physical Stock decreases and the matching Frozen quantity is released; assigned SN status becomes Outbound."],
  ["Faulty Receiving", "Add the returned unit to Repair condition at the confirmed repair location."],
  ["Transfer Dispatch", "Move quantity from Physical/Frozen into In Transit under one Transfer ID."],
  ["Transfer Receipt", "Remove In Transit and increase Physical at the destination location."],
  ["Move", "Move Physical between locations without changing total warehouse stock."],
  ["Adjustment", "Correct an authorised variance with reason, actor, source and audit evidence."],
  ["Available", "Physical minus Frozen."],
];

export const dataModelEntities = [
  { group: "Structure", items: ["Warehouse", "Location", "Product"] },
  { group: "Inventory", items: ["InventoryBalance", "SerialNumber", "StockTransaction / Ledger"] },
  { group: "Execution", items: ["OutboundOrder", "OutboundOrderLine", "OutboundAllocation", "Transfer", "RepairJob"] },
  { group: "Control", items: ["AuditLog", "Exception", "ERPSyncJob"] },
];

export const uatScenarios = [
  "ERP order appears in To Prepare.",
  "Invalid location is rejected.",
  "Wrong-SKU SN is rejected.",
  "Duplicate SN is rejected.",
  "Incomplete SN quantity prevents preparation confirmation.",
  "Valid location and exact SN set complete preparation atomically.",
  "Prepared leaves Physical unchanged, increases Frozen and reduces Available by the same quantity.",
  "Completed preparation automatically enters Awaiting Pickup.",
  "Awaiting Pickup shows assigned SN as read-only evidence.",
  "Confirm Dispatch reuses assigned SN without rescanning.",
  "Dispatch reduces Physical and Frozen and creates ledger/audit evidence.",
  "ERP failure preserves physical dispatch and creates an exception.",
  "Transfer uses one SN capture and one Transfer ID.",
  "Faulty receiving resolves history or routes the row to an exception.",
  "Inventory reports reconcile to the ledger.",
  "Historical KPIs show unavailable when a reliable baseline is missing.",
];

export const limitations = [
  "Working prototype, not a production deployment.",
  "Mock ERP adapter, not live Kingdee authentication or write-back.",
  "No production SSO or enterprise RBAC validation.",
  "No formal production monitoring, backup or disaster-recovery validation.",
  "Historical reporting depends on a reliable opening-ledger baseline.",
  "Notification channels remain target-state design unless explicitly demonstrated.",
  "Production rollout requires data migration, security review, UAT and IT ownership.",
];

export const prototypeScreenshots = [
  { src: "/projects/wms/01-operations-dashboard.png", title: "Warehouse dashboard", description: "Prioritises work by operational status instead of requiring staff to search across separate records.", alt: "Working WMS prototype operations dashboard showing To Prepare, Awaiting Pickup, repair and exception queues" },
  { src: "/projects/wms/02-outbound-workspace.png", title: "Outbound preparation", description: "Brings ERP reference, location, SN capture and preparation confirmation into one controlled workspace.", alt: "Working WMS prototype outbound workspace with To Prepare and Awaiting Pickup stages" },
  { src: "/projects/wms/03-faulty-receiving.png", title: "Faulty receiving", description: "Uses batch SN validation so normal rows can flow while unresolved units remain exceptions.", alt: "Working WMS prototype batch faulty-unit receiving screen" },
  { src: "/projects/wms/04-transfer-validation.png", title: "Transfer validation", description: "Carries one Transfer ID and serial set through dispatch, transit and destination receipt.", alt: "Working WMS prototype inter-warehouse transfer screen" },
  { src: "/projects/wms/05-inventory-report.png", title: "Product inventory report", description: "Separates Physical, Frozen, Available and In-Transit quantities using controlled definitions.", alt: "Working WMS prototype inventory report showing physical, available and frozen quantities" },
  { src: "/projects/wms/06-warehouse-map.png", title: "Warehouse map", description: "Converts location knowledge from staff memory into a searchable warehouse structure.", alt: "Working WMS prototype warehouse map and location summary" },
  { src: "/projects/wms/07-exception-queue.png", title: "Exception queue", description: "Keeps integration and inventory failures visible instead of allowing them to disappear in email threads.", alt: "Working WMS prototype exception queue grouped by severity" },
];

export const rackRules = [
  { rack: "R1", rows: 4, columns: 6, sides: ["L", "R"], positions: 48 },
  { rack: "R2", rows: 4, columns: 5, sides: ["L", "R"], positions: 40 },
];
