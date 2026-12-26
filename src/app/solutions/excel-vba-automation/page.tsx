import type { Metadata } from 'next'
import Link from 'next/link'
import { pageMetadata, siteUrl } from '@/lib/seo'

const path = '/solutions/excel-vba-automation'
const description = "Custom Excel VBA macros, report automation and workbook troubleshooting in Fredericksburg, Virginia. Request a scoped business automation quote."
export const metadata: Metadata = pageMetadata("Excel VBA Developer & Macro Automation | CivicSpan IT Group", description, path)

const deliverables = [
  [
    "Custom macros and reporting",
    "Automate recurring reporting, data cleanup, formatting, workbook calculations and controlled exports based on your input and output requirements."
  ],
  [
    "Workbook repairs and troubleshooting",
    "Review inherited VBA code and workbook behavior, identify failure points and propose fixes with agreed test cases."
  ],
  [
    "Data validation and workflow controls",
    "Design repeatable checks, user prompts and error-handling to reduce manual rework. We can help identify when a different tool would be more suitable."
  ],
  [
    "Documentation and handoff",
    "Deliver a scoped workbook or script, usage guidance, agreed example tests and a handoff that helps your team understand and maintain its workflow."
  ]
]
const process = [
  [
    "Review",
    "Describe the task, sample workbook structure, Excel version and desired output without sharing confidential records."
  ],
  [
    "Build and test",
    "Agree on the scope, develop using sanitized test data and verify expected behavior against agreed scenarios."
  ],
  [
    "Hand off",
    "Document how to run the macro, expected inputs, limitations and maintenance considerations."
  ]
]
const questions = [
  [
    "Can you fix an existing Excel macro?",
    "Yes, subject to reviewing the workbook, code and desired behavior. We scope troubleshooting before committing to a fix."
  ],
  [
    "Can VBA automate recurring reports?",
    "It can often automate repeatable data, formatting and reporting tasks in desktop Excel. We review the specific requirements first."
  ],
  [
    "Do you support Excel Online?",
    "VBA macros rely on compatible desktop Excel environments. If browser-based workflows are required, we can discuss alternatives such as Power Automate or other appropriate tools."
  ]
]
const related = [
  [
    "SharePoint development and JSON list formatting",
    "/solutions/sharepoint-development"
  ],
  [
    "Workflow automation services",
    "/services#workflow-automation"
  ],
  [
    "Business service packages",
    "/solutions"
  ]
]
const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': siteUrl + path + '#service',
  name: "Excel VBA development and spreadsheet automation",
  description,
  url: siteUrl + path,
  provider: { '@id': siteUrl + '/#organization' },
  areaServed: [{ '@type': 'State', name: 'Virginia' }, { '@type': 'Country', name: 'United States' }],
  serviceType: "Excel VBA development and spreadsheet automation",
}

export default function ServicePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-2 text-sm text-neutral-light">
          <Link href="/" className="text-primary hover:underline">Home</Link><span aria-hidden="true">/</span>
          <Link href="/solutions" className="text-primary hover:underline">Service packages</Link><span aria-hidden="true">/</span>
          <span aria-current="page">Excel VBA development and spreadsheet automation</span>
        </nav>
        <h1 className="max-w-4xl text-4xl font-extrabold leading-tight text-white sm:text-5xl">Excel VBA development and spreadsheet automation</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-neutral-light">Turn repetitive spreadsheet work into reliable, documented processes. CivicSpan develops custom Excel VBA macros and reporting tools, drawing on the founder&apos;s hands-on Excel automation experience at VDOT&apos;s Culpeper District.</p>
        <p className="mt-4 text-sm leading-7 text-neutral-light">Based in Fredericksburg, Virginia. Remote engagements available by scope. Virginia SWaM certified woman-owned small business (#845315).</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/contact" className="rounded-lg bg-primary px-5 py-3 font-bold text-dark hover:bg-primary-dark">Request a scope and quote</Link>
          <a href={"mailto:info@civicspanitgroup.com?subject=" + encodeURIComponent("Excel VBA development and spreadsheet automation quote request")} className="rounded-lg border border-primary/40 px-5 py-3 font-bold text-primary hover:bg-primary/10">Email CivicSpan</a>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="text-3xl font-bold text-white">What we can help with</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {deliverables.map(([name, detail]) => (
            <article key={name} className="rounded-2xl border border-green-500/20 bg-dark-secondary/80 p-6">
              <h3 className="text-xl font-bold text-white">{name}</h3>
              <p className="mt-3 leading-7 text-neutral-light">{detail}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="text-3xl font-bold text-white">How the work is scoped</h2>
        <ol className="mt-7 grid gap-5 md:grid-cols-3">
          {process.map(([name, detail]) => (
            <li key={name} className="rounded-xl border border-white/10 p-5"><h3 className="font-bold text-primary">{name}</h3><p className="mt-2 text-sm leading-7 text-neutral-light">{detail}</p></li>
          ))}
        </ol>
        <p className="mt-6 max-w-4xl leading-7 text-neutral-light">Pricing is based on the workbook complexity, existing code, automation requirements and testing needs. Macro execution depends on your Excel environment and organizational security policies. We do not recommend disabling security controls.</p>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="text-3xl font-bold text-white">Frequently asked questions</h2>
        <dl className="mt-6 max-w-4xl divide-y divide-white/10">
          {questions.map(([q, a]) => <div key={q} className="py-5"><dt className="font-bold text-white">{q}</dt><dd className="mt-2 leading-7 text-neutral-light">{a}</dd></div>)}
        </dl>
        <div className="mt-8 rounded-xl border border-green-500/20 bg-dark-secondary/80 p-6">
          <h2 className="text-xl font-bold text-white">Related services</h2>
          <ul className="mt-3 space-y-3">{related.map(([label, href]) => <li key={href}><Link href={href} className="font-semibold text-primary hover:underline">{label}</Link></li>)}</ul>
          <p className="mt-5 text-sm text-neutral-light">Call <a href="tel:+15407602020" className="text-primary hover:underline">(540) 760-2020</a> or <Link href="/contact" className="text-primary hover:underline">request a proposal</Link>.</p>
        </div>
      </section>
    </>
  )
}
