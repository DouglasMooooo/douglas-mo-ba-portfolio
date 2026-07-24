export const wmsAsIs = [
  "ERP request received",
  "Warehouse checks several records",
  "Missing information is clarified through email, chat or phone",
  "SKU and quantity are manually confirmed",
  "Staff search for physical stock",
  "Goods are prepared",
  "Pickup information is communicated separately",
  "Dispatch is recorded in another register",
  "Outbound SN is checked separately",
  "Faulty-unit return is followed up separately",
  "Weekly reporting is manually compiled and reconciled",
];

export const wmsToBe = [
  "ERP SH reference received",
  "Required information is validated",
  "One controlled transaction is created",
  "Stock and physical location become visible",
  "Preparation status is shared",
  "Pickup code and SN are captured at handover",
  "Outbound updates calculated stock",
  "Faulty-unit return remains visible as an open exception",
  "Operational and management reports reuse the same transaction data",
];

export const workflowChanges = [
  { title: "Removed", text: "Separate manual stock balances and repeated searches for basic transaction status." },
  { title: "Merged", text: "Dispatch, pickup, serial-number and aftersales references are linked through the same transaction journey." },
  { title: "Standardised", text: "Actions, required fields, statuses, locations and exception definitions use controlled rules." },
  { title: "Automated in the prototype", text: "Calculated stock, exception flags and reporting views update from governed ledger entries." },
];

export const communicationReplacements = [
  ["Is the order ready?", "Prepared status"],
  ["Where is the stock?", "Location_Code"],
  ["Has the customer collected it?", "Outbound status and pickup code"],
  ["Which unit was dispatched?", "Outbound SN"],
  ["Has the faulty unit returned?", "Pending-return exception"],
  ["Why does stock not reconcile?", "Validation and adjustment status"],
  ["What requires attention today?", "Exception dashboard"],
  ["How many units were dispatched?", "Reusable reporting view"],
];

export const informationQuality = [
  {
    title: "Completeness",
    items: [
      "Required fields depend on transaction type.",
      "Outbound replacement requires SH reference, SKU, quantity, SN, pickup code and source location.",
      "Return-to-repair requires SN and repair location.",
      "Incomplete entries are surfaced as exceptions.",
    ],
  },
  {
    title: "Validity",
    items: [
      "SKU must exist in Product Master.",
      "Location must exist in Location Master.",
      "Action must come from the approved action list.",
      "Quantity must pass numeric and range checks.",
    ],
  },
  {
    title: "Consistency",
    items: [
      "Prepared has no stock effect.",
      "Outbound reduces stock.",
      "Return_to_Repair adds repair inventory.",
      "Status definitions are reused across operational and reporting views.",
    ],
  },
  {
    title: "Uniqueness",
    items: [
      "Detect duplicate transaction records.",
      "Detect inappropriate duplicate SN use.",
      "Retain source-row traceability.",
    ],
  },
  {
    title: "Timeliness",
    items: [
      "Rank open aftersales returns by days outstanding.",
      "Surface old Prepared transactions and unresolved validation errors.",
      "Support escalation based on age and priority.",
    ],
  },
  {
    title: "Traceability",
    items: [
      "Retain the ERP or SH reference and source transaction.",
      "Link serial number and location movements where unit identity is required.",
      "Record an adjustment reason and source-row reference for every correction.",
    ],
  },
];

export const reworkItems = [
  { source: "Entering one transaction into multiple sheets", control: "Single controlled transaction ledger" },
  { source: "Rebuilding weekly shipment totals", control: "Reusable reporting view" },
  { source: "Maintaining a second manual stock balance", control: "Rule-based calculated stock" },
  { source: "Repeated serial-number searches", control: "Searchable transaction history" },
  { source: "Reconfirming pickup status", control: "Recorded outbound status and pickup code" },
  { source: "Manually checking faulty-unit return status", control: "Open-return exception view" },
  { source: "Recleaning data before reporting", control: "Entry validation and standardised fields" },
  { source: "Correcting incomplete records late in the process", control: "Required-field validation at entry" },
];

export interface ExceptionRule {
  exception: string;
  trigger: string;
  owner: string;
  action: string;
  response: string;
  escalation: string;
  evidence: string;
}

export const exceptionRules: ExceptionRule[] = [
  { exception: "Faulty unit not returned", trigger: "Outbound replacement has no linked Return_to_Repair event", owner: "Aftersales coordinator", action: "Confirm expected return and follow up", response: "Review daily", escalation: "Age or priority threshold breached", evidence: "Linked return transaction or approved closure reason" },
  { exception: "Prepared order not collected", trigger: "Prepared status remains open beyond the target collection window", owner: "Warehouse coordinator", action: "Confirm pickup plan and stock status", response: "Next business day", escalation: "No confirmed collection date", evidence: "Outbound transaction or cancelled preparation" },
  { exception: "Missing outbound SN", trigger: "SN-required outbound record is incomplete", owner: "Dispatch operator", action: "Verify the dispatched unit before closure", response: "Before handover closes", escalation: "Record cannot be corrected at source", evidence: "Validated SN on the outbound row" },
  { exception: "Invalid location", trigger: "Location_Code is absent from Location Master", owner: "Warehouse coordinator", action: "Correct the location or request master-data change", response: "Same business day", escalation: "Physical stock cannot be located", evidence: "Valid master-linked location" },
  { exception: "Negative stock", trigger: "Calculated balance falls below zero", owner: "Inventory controller", action: "Review transaction sequence and physical stock", response: "Immediate review", escalation: "Unresolved after transaction and count review", evidence: "Corrected source entry or approved adjustment" },
  { exception: "Mixed-container mismatch", trigger: "Container summary does not equal SKU-level detail", owner: "Warehouse coordinator", action: "Reconcile container lines and physical contents", response: "Before next movement", escalation: "Mismatch remains after recount", evidence: "Matching container and detail totals" },
  { exception: "ERP reference missing", trigger: "A controlled action requiring SH_No has no valid reference", owner: "Requesting operations team", action: "Provide or validate the ERP reference", response: "Before preparation", escalation: "Work is time-critical and reference remains unavailable", evidence: "Validated SH_No linked to the transaction" },
  { exception: "Weekly report difference", trigger: "Reporting total does not reconcile to the transaction view", owner: "Reporting owner", action: "Trace the variance to source rows and definitions", response: "Before report release", escalation: "Material difference remains unresolved", evidence: "Reconciliation result and variance explanation" },
];

export const traceabilityChain = [
  ["Business problem", "Staff repeatedly ask whether replacement units have been collected and whether faulty units have returned."],
  ["Business requirement", "The business needs visibility of the complete replacement-and-return journey."],
  ["Functional requirement", "The system must separately record outbound replacement and return-to-repair events linked by SH_No."],
  ["Business rule", "Outbound reduces stock; Return_to_Repair adds repair inventory; an open return remains an exception until completed."],
  ["User story", "As an aftersales coordinator, I want to see outstanding faulty-unit returns so that I can follow up overdue cases."],
  ["Acceptance criterion", "A completed outbound replacement without a corresponding return appears in the pending-return view."],
  ["UAT test", "Create an outbound record without a return, confirm the exception appears, then create the return and confirm it closes."],
  ["Operational KPI", "Open faulty-unit returns by ageing band."],
];

export const rackRules = [
  { rack: "R1", rows: 4, columns: 6, sides: ["L", "R"], positions: 48 },
  { rack: "R2", rows: 4, columns: 5, sides: ["L", "R"], positions: 40 },
];
