export interface UATScenario {
  id: string;
  scenario: string;
  given: string;
  when: string;
  then: string;
}

export default function UATTable({ scenarios }: { scenarios: UATScenario[] }) {
  return <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
    <table className="min-w-[980px] w-full text-left text-sm">
      <thead className="bg-ink text-white"><tr>{["ID", "Scenario", "Given", "When", "Then"].map(item => <th key={item} className="px-5 py-4">{item}</th>)}</tr></thead>
      <tbody className="divide-y divide-slate-100">{scenarios.map(item => <tr key={item.id}>
        <td className="px-5 py-4 font-mono text-xs font-bold text-teal-700">{item.id}</td>
        <td className="px-5 py-4 font-bold text-slate-900">{item.scenario}</td>
        <td className="px-5 py-4 leading-6 text-slate-600">{item.given}</td>
        <td className="px-5 py-4 leading-6 text-slate-600">{item.when}</td>
        <td className="px-5 py-4 leading-6 text-slate-700">{item.then}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}
