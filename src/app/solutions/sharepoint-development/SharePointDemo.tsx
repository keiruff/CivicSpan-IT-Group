'use client'

import { useState } from 'react'

type Status = 'On track' | 'Review needed' | 'Blocked' | 'Complete'
type DemoRow = { id: string; item: string; owner: string; date: string; status: Status }
type Demo = { sector: string; name: string; itemLabel: string; ownerLabel: string; dateLabel: string; purpose: string; rows: DemoRow[] }

const demos: Demo[] = [
  {
    sector: 'Infrastructure',
    name: 'Design review tracker',
    itemLabel: 'Review item',
    ownerLabel: 'Discipline',
    dateLabel: 'Due date',
    purpose: 'Coordinate comments, review dates and handoffs while design files stay in their existing systems.',
    rows: [
      { id: 'INF-01', item: 'Drainage plan review', owner: 'Hydraulics', date: 'Jan 15', status: 'On track' },
      { id: 'INF-02', item: 'Utility conflict check', owner: 'Utilities', date: 'Jan 12', status: 'Blocked' },
      { id: 'INF-03', item: 'Drawing checklist', owner: 'Roadway', date: 'Jan 14', status: 'Review needed' },
      { id: 'INF-04', item: 'Document register update', owner: 'Project controls', date: 'Jan 08', status: 'Complete' },
      { id: 'INF-05', item: 'Survey handoff', owner: 'Survey', date: 'Jan 19', status: 'On track' },
    ],
  },
  {
    sector: 'Government & education',
    name: 'Equipment and purchase requests',
    itemLabel: 'Request',
    ownerLabel: 'Department',
    dateLabel: 'Target date',
    purpose: 'Give IT and procurement teams a shared view of equipment requests, approvals and follow-up.',
    rows: [
      { id: 'REQ-01', item: 'Laptop refresh', owner: 'IT services', date: 'Jan 22', status: 'Review needed' },
      { id: 'REQ-02', item: 'Classroom projector', owner: 'Instruction', date: 'Jan 20', status: 'On track' },
      { id: 'REQ-03', item: 'Network switch', owner: 'Operations', date: 'Jan 13', status: 'Blocked' },
      { id: 'REQ-04', item: 'Desk monitor setup', owner: 'Administration', date: 'Jan 07', status: 'Complete' },
      { id: 'REQ-05', item: 'Printer replacement', owner: 'Facilities', date: 'Jan 18', status: 'On track' },
    ],
  },
  {
    sector: 'Agriculture',
    name: 'Farm equipment and inspection log',
    itemLabel: 'Inspection or task',
    ownerLabel: 'Area',
    dateLabel: 'Next check',
    purpose: 'Track routine equipment checks and farm operations without exposing production or customer records.',
    rows: [
      { id: 'AG-01', item: 'Irrigation line inspection', owner: 'Field A', date: 'Jan 14', status: 'On track' },
      { id: 'AG-02', item: 'Soil sample results', owner: 'Greenhouse', date: 'Jan 11', status: 'Review needed' },
      { id: 'AG-03', item: 'Pump maintenance', owner: 'Water station', date: 'Jan 09', status: 'Blocked' },
      { id: 'AG-04', item: 'Inventory check', owner: 'Storage', date: 'Jan 06', status: 'Complete' },
      { id: 'AG-05', item: 'Sensor battery check', owner: 'Field B', date: 'Jan 18', status: 'On track' },
    ],
  },
]

const statuses: Status[] = ['On track', 'Review needed', 'Blocked', 'Complete']
const colors: Record<Status, string> = {
  'On track': 'bg-sky-100 text-sky-900',
  'Review needed': 'bg-amber-100 text-amber-900',
  'Blocked': 'bg-rose-100 text-rose-900',
  'Complete': 'bg-emerald-100 text-emerald-900',
}

// Original reusable formatting snippet, using the documented SharePoint Online v2 schema.
// Apply to a single-choice Status column containing the four exact choice values.
const statusJson = JSON.stringify({
  $schema: 'https://developer.microsoft.com/json-schemas/sp/v2/column-formatting.schema.json',
  elmType: 'div',
  style: { display: 'flex', 'align-items': 'center', 'padding': '2px 0' },
  children: [{
    elmType: 'span',
    style: {
      'border-radius': '12px',
      padding: '3px 9px',
      'font-weight': '600',
      'background-color': "=if(@currentField == 'Complete', '#d1fae5', if(@currentField == 'Blocked', '#ffe4e6', if(@currentField == 'Review needed', '#fef3c7', if(@currentField == 'On track', '#e0f2fe', '#e2e8f0'))))",
      color: "=if(@currentField == 'Complete', '#065f46', if(@currentField == 'Blocked', '#881337', if(@currentField == 'Review needed', '#78350f', if(@currentField == 'On track', '#0c4a6e', '#334155'))))",
    },
    txtContent: '@currentField',
  }],
}, null, 2)

export default function SharePointDemo() {
  const [sector, setSector] = useState(0)
  const [filter, setFilter] = useState<Status | 'All'>('All')
  const [formatted, setFormatted] = useState(true)
  const demo = demos[sector]
  const rows = filter === 'All' ? demo.rows : demo.rows.filter((row) => row.status === filter)

  return (
    <div className="mt-7">
      <div className="flex flex-wrap gap-2" aria-label="Example industry">
        {demos.map((item, i) => (
          <button key={item.sector} type="button" aria-pressed={sector === i}
            onClick={() => { setSector(i); setFilter('All') }}
            className={'rounded-lg border px-4 py-2.5 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-primary ' + (sector === i ? 'border-primary bg-primary text-dark' : 'border-white/20 bg-dark text-white hover:border-primary')}>
            {item.sector}
          </button>
        ))}
      </div>
      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-300 bg-slate-50 text-slate-900 shadow-xl">
        <div className="border-b border-slate-200 bg-white p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-600">Illustrative demo | Sample records only</p>
          <h3 className="mt-2 text-2xl font-extrabold">{demo.name}</h3>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">{demo.purpose}</p>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {statuses.map((status) => (
              <button key={status} type="button" aria-pressed={filter === status}
                onClick={() => setFilter(filter === status ? 'All' : status)}
                className={'rounded-lg border p-3 text-left focus-visible:ring-2 focus-visible:ring-sky-700 ' + (filter === status ? 'border-slate-800 bg-slate-100' : 'border-slate-200 bg-white hover:bg-slate-100')}>
                <span className="block text-xs font-semibold text-slate-600">{status}</span>
                <span className="block text-2xl font-bold tabular-nums">{demo.rows.filter((row) => row.status === status).length}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 sm:px-7">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="civicspan-demo-filter" className="text-sm font-semibold">Status</label>
            <select id="civicspan-demo-filter" value={filter} onChange={(e) => setFilter(e.target.value as Status | 'All')} className="max-w-full rounded-md border border-slate-300 bg-white px-2 py-1.5 text-sm">
              <option value="All">All records</option>
              {statuses.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <button type="button" aria-pressed={formatted} onClick={() => setFormatted(!formatted)} className="rounded-md bg-slate-900 px-3 py-2 text-sm font-semibold text-white focus-visible:ring-2 focus-visible:ring-sky-700">
            {formatted ? 'Switch to plain list' : 'Apply color formatting'}
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-600">
              <tr><th scope="col" className="px-4 py-3 sm:px-7">ID</th><th scope="col" className="px-3 py-3">{demo.itemLabel}</th><th scope="col" className="px-3 py-3">{demo.ownerLabel}</th><th scope="col" className="px-3 py-3">{demo.dateLabel}</th><th scope="col" className="px-4 py-3">Status</th></tr>
            </thead>
            <tbody>
              {rows.map((row) => <tr key={row.id} className="border-b border-slate-200 bg-white last:border-b-0"><td className="whitespace-nowrap px-4 py-4 text-slate-600 sm:px-7">{row.id}</td><th scope="row" className="px-3 py-4 font-semibold">{row.item}</th><td className="px-3 py-4">{row.owner}</td><td className="whitespace-nowrap px-3 py-4">{row.date}</td><td className="px-4 py-4">{formatted ? <span className={'inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ' + colors[row.status]}>{row.status}</span> : <span>{row.status}</span>}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p aria-live="polite" className="border-t border-slate-200 px-4 py-3 text-xs text-slate-600 sm:px-7">{rows.length} of {demo.rows.length} records shown. Formatting changes the presentation, not the underlying data.</p>
      </div>
      <details className="mt-5 rounded-xl border border-green-500/20 bg-dark p-5">
        <summary className="cursor-pointer font-semibold text-primary">See the original SharePoint JSON example</summary>
        <p className="mt-3 text-sm leading-relaxed text-neutral-light">For SharePoint Online, use a single-choice Status column with the four values shown. In the column formatting pane, use advanced mode, paste this code and preview it in a test list. The counters and filters above are browser demo features; the JSON below formats the status field only. Tenant testing and version checks are required before production use.</p>
        <pre className="mt-4 max-h-72 overflow-auto rounded-lg bg-slate-950 p-4 text-xs leading-relaxed text-slate-200"><code>{statusJson}</code></pre>
        <a href={'data:application/json;charset=utf-8,' + encodeURIComponent(statusJson)} download="civicspan-status-format.json" className="mt-4 inline-block rounded-lg border border-primary/40 px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/10">Download sample JSON</a>
      </details>
    </div>
  )
}
