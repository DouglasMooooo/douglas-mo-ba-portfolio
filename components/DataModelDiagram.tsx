const dimensions = [
  { name: "DimDate", fields: ["Date", "Year · Quarter", "Month · Year_Month"] },
  { name: "DimCustomer", fields: ["Customer_Key", "Segment · Account_Owner", "Region · Customer_Status"] },
  { name: "DimProduct", fields: ["Product_Key", "Category", "Product_Group"] },
  { name: "DimRegion", fields: ["Region_Key", "Region"] },
  { name: "DimSalesperson", fields: ["Salesperson_Key", "Salesperson · Team"] },
  { name: "FactTarget", fields: ["Date_Key · Region_Key", "Revenue_Target", "Gross_Profit_Target"] },
];

const factFields = ["Order_ID · Order_Date", "Customer_Key · Product_Key", "Region_Key · Salesperson_Key", "Quantity · Unit_Price · Unit_Cost", "Revenue · Gross_Profit", "Delivery_Days · Delivery_Status"];

export default function DataModelDiagram() {
  return <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-8">
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr_1fr] lg:items-center">
      <div className="grid gap-4">{dimensions.slice(0,3).map(item => <ModelTable key={item.name} {...item} />)}</div>
      <div className="relative">
        <div className="hidden lg:block"><span className="absolute -left-6 top-1/2 h-px w-6 bg-teal-400" /><span className="absolute -right-6 top-1/2 h-px w-6 bg-teal-400" /></div>
        <article className="rounded-2xl border-2 border-teal-600 bg-ink p-6 text-white shadow-soft">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-300">Central fact table</p>
          <h3 className="mt-3 font-[var(--font-manrope)] text-2xl font-bold">FactSales</h3>
          <ul className="mt-5 space-y-2">{factFields.map(field => <li key={field} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-mono text-xs text-slate-200">{field}</li>)}</ul>
        </article>
        <p className="mt-4 text-center text-xs font-semibold leading-5 text-teal-800">Single-direction dimension filters → FactSales</p>
      </div>
      <div className="grid gap-4">{dimensions.slice(3).map(item => <ModelTable key={item.name} {...item} />)}</div>
    </div>
    <p className="mt-7 text-sm leading-6 text-slate-600"><strong className="text-slate-900">Model intent:</strong> separate descriptive attributes from transactions, control filter propagation and keep target grain explicit so revenue and target comparisons remain interpretable.</p>
  </div>;
}

function ModelTable({ name, fields }: { name: string; fields: string[] }) {
  return <article className="rounded-xl border border-slate-200 bg-white p-4">
    <h3 className="font-mono text-sm font-bold text-teal-800">{name}</h3>
    <ul className="mt-3 space-y-1.5">{fields.map(field => <li key={field} className="text-xs leading-5 text-slate-600">{field}</li>)}</ul>
  </article>;
}
