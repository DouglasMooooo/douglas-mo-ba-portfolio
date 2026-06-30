import Link from "next/link";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowsRightLeftIcon,
  ChartBarIcon,
  CheckCircleIcon,
  CircleStackIcon,
  ClipboardDocumentListIcon,
  CubeIcon,
  ExclamationTriangleIcon,
  MagnifyingGlassIcon,
  MapIcon,
  ShieldCheckIcon,
  TableCellsIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import SectionHeader from "@/components/SectionHeader";

export const metadata = {
  title: "Excel-Based Warehouse & Aftersales Inventory Control System",
  description: "A lightweight Excel operational control MVP for warehouse stock, mixed pallets, aftersales replacements, repair returns, and limited SN tracking.",
};

const problems = [
  "Inbound and outbound records were scattered across separate sheets and depended on manual memory.",
  "ERP SH numbers, pickup codes, SKUs, serial numbers, and locations were not consistently linked.",
  "Mixed pallets made normal location-based stock views difficult to read and maintain.",
  "Replacement pickup and faulty-unit return could occur on different dates, creating an open-loop aftersales process.",
  "Warehouse staff needed fast answers to where stock was located and what each mixed pallet contained.",
  "Management needed clear inventory and exception reporting without introducing a complex BI platform.",
];

const ledgerActions = [
  ["Opening", "+", "Establishes the controlled starting balance"],
  ["Prepared", "0", "Reserves or identifies a unit; no stock movement"],
  ["Outbound", "−", "Reduces stock after customer pickup"],
  ["Return_to_Repair", "+", "Adds the faulty unit to the repair area"],
  ["Inbound", "+", "Records received stock"],
  ["Move", "0", "Transfers quantity between locations"],
  ["Adjustment_In", "+", "Corrects a verified positive variance"],
  ["Adjustment_Out", "−", "Corrects a verified negative variance"],
];

const model = [
  { name: "Location_Master", key: "Location_Code", text: "Rack positions and functional zones, including Dispatch, Repair, Return, and Flexible areas." },
  { name: "Product_Stock_Master", key: "SKU", text: "Product attributes, Product/Material classification, and SKU-level stock reporting for 86 imported SKUs." },
  { name: "Stock_Transaction_Log", key: "SH_No", text: "The operational ledger connecting actions, pickup codes, SKUs, quantities, SNs, containers, and locations." },
  { name: "Current_Stock_Detail", key: "Location / Container / SKU / SN", text: "Searchable detail generated from the ledger for operational lookup and mixed-pallet drill-down." },
  { name: "Warehouse_Layout", key: "Location_Code", text: "A visual rack and zone map that shows stock summaries without overcrowding the floor view." },
  { name: "Dashboard", key: "Status and exception logic", text: "Inventory level, mixed-container, repair visibility, pending returns, and validation exceptions." },
];

const excelFeatures = [
  { icon: TableCellsIcon, title: "Structured operational ledger", text: "A single append-style log creates one source of truth for every stock-affecting event." },
  { icon: CircleStackIcon, title: "Formula-driven stock state", text: "Dynamic rollups translate transaction actions into current quantity, location, and status views." },
  { icon: MagnifyingGlassIcon, title: "Multi-key search", text: "Users can trace stock by location, container, SKU, SN, ERP SH number, or pickup code." },
  { icon: ExclamationTriangleIcon, title: "Validation and exception logic", text: "Operational gaps are surfaced as pending or invalid records instead of being hidden in raw rows." },
  { icon: MapIcon, title: "Visual warehouse layout", text: "Rack geometry and functional zones are represented in a floor-friendly, readable Excel view." },
  { icon: ChartBarIcon, title: "Decision-focused reporting", text: "Management sees stock levels and open exceptions without needing a separate BI implementation." },
];

const skills = [
  "Business process analysis",
  "Excel data modelling",
  "Transaction-ledger design",
  "Business rule translation",
  "Master data cleansing",
  "Formula-driven reporting",
  "Exception and status logic",
  "Operational dashboard design",
  "Warehouse layout visualisation",
  "MVP scoping and migration thinking",
];

function Rack({ name, bays }: { name: string; bays: number }) {
  const rows = [4, 3, 2, 1];
  const positions = Array.from({ length: bays }, (_, index) => index + 1).flatMap(bay => [
    { bay, side: "L" },
    { bay, side: "R" },
  ]);

  return <div className="min-w-[760px]">
    <div className="mb-3 flex items-center justify-between"><h4 className="font-bold text-ink">{name === "R1" ? "Rack 1 · 6 bays" : "Rack 2 · 5 bays"}</h4><span className="text-xs text-slate-500">Row 4 top · Row 1 bottom</span></div>
    <div className="space-y-2">{rows.map(row => <div key={row} className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${bays * 2}, minmax(52px, 1fr))` }}>
      {positions.map(({ bay, side }) => {
        const code = `${name}-${row}-${bay}-${side}`;
        const mixed = code === "R1-1-2-L";
        return <div key={code} className={`rounded-md border px-1.5 py-3 text-center font-mono text-[10px] ${mixed ? "border-amber-400 bg-amber-100 font-bold text-amber-900" : "border-slate-200 bg-white text-slate-500"}`}>{mixed ? "MIX-001" : code}</div>;
      })}
    </div>)}</div>
  </div>;
}

const Nav = () => <nav className="sticky top-[73px] z-30 hidden border-y border-slate-200 bg-white/95 backdrop-blur lg:block"><div className="container-shell flex gap-6 overflow-x-auto py-3 text-xs font-bold text-slate-500"><a href="#problem">Problem</a><a href="#process">Process</a><a href="#model">Data model</a><a href="#excel">Excel design</a><a href="#mixed">Mixed pallets</a><a href="#sn">SN logic</a><a href="#layout">Layout</a><a href="#dashboard">Dashboard</a><a href="#value">Value</a></div></nav>;

export default function ExcelWarehouseControlPage() {
  return <>
    <section className="hero-bright relative overflow-hidden text-white">
      <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border-[56px] border-white/10" />
      <div className="container-shell relative py-16 sm:py-24">
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-bold text-blue-100"><ArrowLeftIcon className="h-4 w-4" /> All projects</Link>
        <p className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-blue-100">Case study · Warehouse & aftersales operations</p>
        <h1 className="mt-4 max-w-5xl font-[var(--font-manrope)] text-4xl font-extrabold tracking-tight sm:text-6xl">Excel-Based Warehouse & Aftersales Inventory Control System</h1>
        <p className="mt-6 max-w-4xl text-lg leading-8 text-blue-50/90">A lightweight Excel operational control MVP connecting warehouse locations, mixed pallets, replacement-unit pickup, repair returns, limited SN tracking, and inventory-level reporting through one structured transaction ledger.</p>
        <div className="mt-10 flex flex-wrap gap-2">{["Excel", "Process design", "Data modelling", "Inventory control", "Operational reporting", "MVP design"].map(item => <span key={item} className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold">{item}</span>)}</div>
        <div className="mt-12 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/20 bg-white/15 sm:grid-cols-4">
          {[["8", "Ledger action types"], ["86", "Imported SKUs"], ["2", "Rack structures"], ["4", "Functional zones"]].map(([value, label]) => <div key={label} className="bg-white/10 p-5"><p className="font-[var(--font-manrope)] text-3xl font-extrabold">{value}</p><p className="mt-1 text-xs text-blue-100">{label}</p></div>)}
        </div>
      </div>
    </section>
    <Nav />

    <section id="problem" className="section-space"><div className="container-shell">
      <DisclaimerBanner />
      <div className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.7fr]">
        <div><p className="eyebrow">01 · Business problem</p><h2 className="mt-3 font-[var(--font-manrope)] text-3xl font-extrabold">The gap was control, not technology</h2><p className="mt-4 leading-7 text-slate-600">The warehouse did not need a heavy WMS implementation. It needed a shared structure that staff could operate immediately and management could understand.</p></div>
        <div className="grid gap-4 sm:grid-cols-2">{problems.map((problem, index) => <article key={problem} className="card flex gap-4 p-5"><span className="font-mono text-xs font-bold text-teal-700">0{index + 1}</span><p className="text-sm font-semibold leading-6 text-slate-700">{problem}</p></article>)}</div>
      </div>
      <div className="mt-12 rounded-2xl border border-blue-100 bg-blue-50 p-6"><p className="text-xs font-bold uppercase tracking-wider text-blue-700">My contribution</p><p className="mt-3 max-w-5xl leading-7 text-blue-950">I analysed the warehouse and aftersales workflow, identified the missing data links, and redesigned the control model around a single Stock_Transaction_Log. I then structured the supporting master data, current-stock views, mixed-pallet logic, visual layout, and exception reporting as an Excel-based MVP.</p></div>
    </div></section>

    <section id="process" className="section-space bg-sand"><div className="container-shell">
      <SectionHeader eyebrow="02 · Process mapping" title="Control the timing gap in aftersales replacement" description="A replacement unit may leave before the faulty unit returns. The model keeps those events separate while linking them through the ERP SH number." />
      <div className="mt-10 grid gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-stretch">
        {[
          ["1", "ERP SH received", "SH_No becomes the primary business reference."],
          ["2", "Replacement prepared", "Prepared status records readiness but does not reduce stock."],
          ["3", "Customer pickup", "Pickup_Code identifies the unit; Outbound reduces stock."],
          ["4", "Faulty unit pending", "The open loop remains visible until the old unit returns."],
          ["5", "Return to repair", "Return_to_Repair adds the SN-tracked unit to the repair area."],
        ].map(([step, title, text], index) => <div key={title} className="contents"><article className="card p-5"><span className="font-mono text-xs font-bold text-teal-700">STEP {step}</span><h3 className="mt-3 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>{index < 4 && <ArrowRightIcon className="mx-auto h-5 w-5 self-center text-slate-300 max-lg:rotate-90" />}</div>)}
      </div>
      <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white"><table className="min-w-[760px] w-full text-left text-sm"><thead className="bg-ink text-white"><tr>{["Action", "Stock effect", "Control meaning"].map(item => <th key={item} className="px-5 py-4">{item}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{ledgerActions.map(([action, effect, meaning]) => <tr key={action}><td className="px-5 py-3 font-mono text-xs font-bold text-teal-700">{action}</td><td className="px-5 py-3"><span className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2 font-bold ${effect === "+" ? "bg-emerald-100 text-emerald-700" : effect === "−" ? "bg-rose-100 text-rose-700" : "bg-slate-100 text-slate-600"}`}>{effect}</span></td><td className="px-5 py-3 text-slate-600">{meaning}</td></tr>)}</tbody></table></div>
    </div></section>

    <section id="model" className="section-space"><div className="container-shell">
      <SectionHeader eyebrow="03 · Data model" title="One ledger, several purpose-built views" description="The Stock_Transaction_Log is the operational centre. Master tables provide controlled references; detail, layout, and dashboard sheets provide task-specific views." />
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{model.map((item, index) => <article key={item.name} className={`card p-6 ${index === 2 ? "border-blue-300 ring-4 ring-blue-50" : ""}`}><div className="flex items-center justify-between"><CircleStackIcon className="h-6 w-6 text-teal-700" /><span className="font-mono text-[10px] text-slate-400">{index === 2 ? "CENTRAL LEDGER" : "CONTROLLED VIEW"}</span></div><h3 className="mt-5 font-mono text-sm font-bold text-ink">{item.name}</h3><p className="mt-2 text-xs font-semibold text-teal-700">Key: {item.key}</p><p className="mt-4 text-sm leading-6 text-slate-600">{item.text}</p></article>)}</div>
      <div className="mt-8 rounded-2xl bg-ink p-6 text-white"><p className="text-xs font-bold uppercase tracking-wider text-teal-300">Relationship logic</p><p className="mt-3 text-sm leading-7 text-slate-200">SH_No links the aftersales case journey. SKU connects product master and quantity reporting. Location_Code connects transactions to the warehouse map. Container_Code groups multiple SKUs on one physical pallet. SN is used only where unit-level traceability creates business value.</p></div>
    </div></section>

    <section id="excel" className="section-space bg-sand"><div className="container-shell">
      <SectionHeader eyebrow="04 · Excel features" title="Excel used as an operational product, not a static report" description="The workbook combines controlled input, business-rule logic, searchable views, visual layout, and exception reporting in one accessible MVP." />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{excelFeatures.map(({ icon: Icon, title, text }) => <article key={title} className="card p-6"><Icon className="h-7 w-7 text-teal-700" /><h3 className="mt-4 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</div>
      <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft"><div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3"><div className="flex items-center gap-2"><TableCellsIcon className="h-5 w-5 text-emerald-700" /><span className="text-sm font-bold">Stock_Transaction_Log</span></div><span className="text-xs text-slate-500">Illustrative, anonymised rows</span></div><div className="overflow-x-auto"><table className="min-w-[1050px] w-full text-left text-xs"><thead className="bg-emerald-700 text-white"><tr>{["Date", "SH_No", "Pickup_Code", "Action", "SKU", "Qty", "SN", "From", "To", "Container_Code", "Status"].map(item => <th key={item} className="px-3 py-3 font-semibold">{item}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{[
        ["2026-06-03", "SH-1042", "PK-371", "Prepared", "10-208-00069-01", "1", "SN-A102", "R1-1-2-L", "Dispatch", "MIX-001", "Ready"],
        ["2026-06-04", "SH-1042", "PK-371", "Outbound", "10-208-00069-01", "1", "SN-A102", "Dispatch", "Customer", "—", "Completed"],
        ["2026-06-08", "SH-1042", "PK-371", "Return_to_Repair", "10-208-00069-01", "1", "SN-R884", "Customer", "Repair", "—", "Received"],
      ].map(row => <tr key={row[3]}>{row.map((cell, index) => <td key={`${cell}-${index}`} className={`px-3 py-3 ${index === 3 ? "font-mono font-bold text-teal-700" : "text-slate-600"}`}>{cell}</td>)}</tr>)}</tbody></table></div></div>
    </div></section>

    <section id="mixed" className="section-space"><div className="container-shell">
      <SectionHeader eyebrow="05 · Mixed pallet handling" title="Summary on the floor, detail on demand" description="Container_Code solves the many-SKUs-to-one-location problem without turning the warehouse layout into an unreadable spreadsheet." />
      <div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.4fr]">
        <article className="rounded-3xl bg-amber-50 p-7 ring-1 ring-amber-200"><CubeIcon className="h-8 w-8 text-amber-700" /><p className="mt-6 text-xs font-bold uppercase tracking-wider text-amber-700">Warehouse layout summary</p><h3 className="mt-3 font-[var(--font-manrope)] text-2xl font-extrabold">Mixed: 3 SKUs</h3><dl className="mt-6 space-y-3 text-sm"><div className="flex justify-between border-b border-amber-200 pb-3"><dt className="text-amber-800">Location</dt><dd className="font-mono font-bold">R1-1-2-L</dd></div><div className="flex justify-between border-b border-amber-200 pb-3"><dt className="text-amber-800">Container</dt><dd className="font-mono font-bold">MIX-001</dd></div><div className="flex justify-between"><dt className="text-amber-800">Total quantity</dt><dd className="font-bold">30</dd></div></dl></article>
        <article className="card overflow-hidden"><div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-4"><div><p className="text-xs font-bold uppercase tracking-wider text-teal-700">Current_Stock_Detail</p><h3 className="mt-1 font-bold">Container drill-down</h3></div><MagnifyingGlassIcon className="h-6 w-6 text-slate-400" /></div><div className="overflow-x-auto"><table className="min-w-[650px] w-full text-left text-sm"><thead><tr>{["Location_Code", "Container_Code", "SKU", "Qty"].map(item => <th key={item} className="px-5 py-4 text-xs text-slate-500">{item}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{[["R1-1-2-L", "MIX-001", "10-208-00069-01", "15"], ["R1-1-2-L", "MIX-001", "10-208-00098-00", "12"], ["R1-1-2-L", "MIX-001", "10-208-00156-00", "3"]].map(row => <tr key={row[2]}>{row.map((cell, index) => <td key={cell} className={`px-5 py-4 ${index < 3 ? "font-mono text-xs" : "font-bold"}`}>{cell}</td>)}</tr>)}</tbody><tfoot className="bg-slate-50 font-bold"><tr><td className="px-5 py-4" colSpan={3}>Container total</td><td className="px-5 py-4">30</td></tr></tfoot></table></div></article>
      </div>
    </div></section>

    <section id="sn" className="section-space bg-ink text-white"><div className="container-shell">
      <div className="[&_.eyebrow]:text-teal-300 [&_h2]:text-white [&_p]:text-slate-300"><SectionHeader eyebrow="06 · SN tracking logic" title="Traceability only where the process needs it" description="The design avoids forcing serial-number capture onto every stock record. Unit-level tracking is reserved for aftersales movements where identity matters." /></div>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{[
        ["Outbound replacement", "SN required", true, "Identifies the exact good unit collected by the customer."],
        ["Returned repair unit", "SN required", true, "Connects the faulty unit to the repair inventory and SH journey."],
        ["Opening stock", "SN not required", false, "Allows a practical starting balance without retrospective serial capture."],
        ["Materials", "Qty-based", false, "Tracks consumable or component stock at quantity level."],
      ].map(([title, rule, required, text]) => <article key={String(title)} className="rounded-2xl border border-white/10 bg-white/5 p-6"><div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${required ? "bg-teal-300 text-ink" : "bg-white/10 text-slate-200"}`}><ShieldCheckIcon className="h-4 w-4" />{rule}</div><h3 className="mt-5 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{text}</p></article>)}</div>
    </div></section>

    <section id="layout" className="section-space"><div className="container-shell">
      <SectionHeader eyebrow="07 · Warehouse layout" title="A rack map designed for the people on the floor" description="Location codes stay systematic while the visual arrangement mirrors the physical warehouse: Row 4 at the top, Row 1 at the bottom, and Left/Right positions within each bay." />
      <div className="mt-10 space-y-10 overflow-x-auto rounded-3xl border border-slate-200 bg-sand p-6 sm:p-8"><Rack name="R1" bays={6} /><Rack name="R2" bays={5} /></div>
      <div className="mt-6 grid gap-4 sm:grid-cols-4">{["Dispatch", "Repair", "Return", "Flexible"].map((zone, index) => <div key={zone} className={`rounded-xl border p-4 text-center text-sm font-bold ${["border-blue-200 bg-blue-50 text-blue-800", "border-violet-200 bg-violet-50 text-violet-800", "border-rose-200 bg-rose-50 text-rose-800", "border-slate-200 bg-slate-50 text-slate-700"][index]}`}>{zone} zone</div>)}</div>
    </div></section>

    <section id="dashboard" className="section-space bg-sand"><div className="container-shell">
      <SectionHeader eyebrow="08 · Dashboard and exceptions" title="Operational visibility before decorative charts" description="The reporting layer prioritises stock position, pending actions, validation gaps, and repair visibility—the questions users need answered during the day." />
      <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft"><div className="flex flex-col gap-3 border-b border-slate-200 bg-ink px-6 py-5 text-white sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs font-bold uppercase tracking-wider text-teal-300">Inventory control dashboard</p><h3 className="mt-1 font-[var(--font-manrope)] text-xl font-extrabold">Warehouse & Aftersales Overview</h3></div><span className="rounded-full bg-white/10 px-3 py-1 text-xs">Excel MVP</span></div><div className="p-6"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[["86", "Master SKUs"], ["1", "Mixed container"], ["3", "Repair units"], ["2", "Pending exceptions"]].map(([value, label], index) => <div key={label} className="rounded-xl border border-slate-200 p-4"><p className={`font-[var(--font-manrope)] text-3xl font-extrabold ${index === 3 ? "text-rose-600" : "text-ink"}`}>{value}</p><p className="mt-1 text-xs text-slate-500">{label}</p></div>)}</div><div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]"><div className="rounded-xl border border-slate-200 p-5"><div className="flex items-center justify-between"><h4 className="font-bold">Inventory by status</h4><ChartBarIcon className="h-5 w-5 text-slate-400" /></div><div className="mt-6 space-y-4">{[["Available", "78%", "bg-emerald-500"], ["Prepared", "12%", "bg-blue-500"], ["Repair", "7%", "bg-violet-500"], ["Exception", "3%", "bg-rose-500"]].map(([label, width, colour]) => <div key={label}><div className="mb-1 flex justify-between text-xs"><span>{label}</span><span className="font-bold">{width}</span></div><div className="h-2 rounded-full bg-slate-100"><div className={`h-2 rounded-full ${colour}`} style={{ width }} /></div></div>)}</div></div><div className="rounded-xl border border-slate-200 p-5"><div className="flex items-center justify-between"><h4 className="font-bold">Pending / exception report</h4><ExclamationTriangleIcon className="h-5 w-5 text-amber-500" /></div><div className="mt-5 space-y-3">{[["SH-1048", "Faulty unit not returned", "4 days"], ["MIX-004", "Container detail mismatch", "Review"], ["SN-R772", "Repair location missing", "Today"]].map(([ref, issue, age]) => <div key={ref} className="rounded-lg bg-slate-50 p-3"><div className="flex justify-between gap-4"><span className="font-mono text-xs font-bold text-teal-700">{ref}</span><span className="text-[10px] font-bold text-rose-600">{age}</span></div><p className="mt-1 text-xs text-slate-600">{issue}</p></div>)}</div></div></div></div></div>
    </div></section>

    <section id="value" className="section-space"><div className="container-shell">
      <SectionHeader eyebrow="09 · Business value" title="A practical control layer with a clear growth path" description="The MVP improves visibility and discipline now while preserving a migration path when transaction volume, collaboration, or reporting needs outgrow Excel." />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{[
        [ClipboardDocumentListIcon, "Single operational trail", "Reduces fragmented records and gives each movement an auditable business reference."],
        [CubeIcon, "Faster stock lookup", "Makes locations and mixed-pallet contents easier for warehouse staff to identify."],
        [WrenchScrewdriverIcon, "Closed-loop aftersales", "Separates replacement pickup from repair return while keeping pending cases visible."],
        [ArrowsRightLeftIcon, "Migration-ready structure", "The ledger and master-data model can later move to Feishu Bitable or feed Power BI."],
      ].map(([Icon, title, text]) => { const ValueIcon = Icon as typeof CheckCircleIcon; return <article key={String(title)} className="card p-6"><ValueIcon className="h-7 w-7 text-teal-700" /><h3 className="mt-4 font-bold">{String(title)}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{String(text)}</p></article>; })}</div>
      <div className="mt-14 grid gap-8 rounded-3xl bg-ink p-7 text-white sm:p-10 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="eyebrow text-teal-300">Skills demonstrated</p><h3 className="mt-3 font-[var(--font-manrope)] text-3xl font-extrabold">Business analysis expressed through Excel</h3><p className="mt-4 text-sm leading-7 text-slate-300">The strongest evidence is not a single formula. It is the translation of workflow, data, control rules, and stakeholder needs into a usable operational product.</p></div><div className="grid gap-3 sm:grid-cols-2">{skills.map(skill => <div key={skill} className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200"><CheckCircleIcon className="h-5 w-5 shrink-0 text-teal-300" />{skill}</div>)}</div></div>
      <div className="mt-12 rounded-2xl border border-amber-200 bg-amber-50 p-6"><p className="text-xs font-bold uppercase tracking-wider text-amber-800">Scope boundary</p><p className="mt-3 leading-7 text-amber-950">This solution is presented as a lightweight Excel-based operational control system and MVP—not a replacement for a WMS or ERP. A future phase could move shared transaction capture to Feishu Bitable and connect the structured data model to Power BI for broader reporting.</p></div>
      <div className="mt-12 flex justify-end"><Link href="/projects" className="button-primary">Explore all projects <ArrowRightIcon className="ml-2 h-4 w-4" /></Link></div>
    </div></section>
  </>;
}
