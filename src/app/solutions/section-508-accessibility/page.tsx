import type { Metadata } from 'next'
import Link from 'next/link'
import { pageMetadata, siteUrl } from '@/lib/seo'

const path = '/solutions/section-508-accessibility'
const description = "Scoped Section 508 support, Word, Excel, PowerPoint and PDF accessibility reviews, website and SharePoint content remediation in Virginia. Request a quote."
export const metadata: Metadata = pageMetadata("Section 508 Accessibility & Document Remediation Support | CivicSpan", description, path)

const deliverables = [
  [
    "Document accessibility reviews",
    "Review scoped Word, Excel, PowerPoint and PDF samples for accessibility barriers, including meaningful headings, reading order, table structure and descriptions for non-text content."
  ],
  [
    "Document remediation support",
    "Assist with agreed corrections, accessible templates and prioritized findings. Complex PDFs, scanned documents and specialized requirements are evaluated before quoting."
  ],
  [
    "Website and SharePoint content checks",
    "Review a defined set of pages or content for descriptive links, alternative text, headings and keyboard-use issues. Document findings and proposed improvements."
  ],
  [
    "Accessible publishing and training",
    "Provide practical guidance for content creators, review documentation and accessible-content handoff."
  ]
]
const process = [
  [
    "Inventory",
    "Identify content types, file counts, intended audience, applicable requirements and delivery deadline."
  ],
  [
    "Assess",
    "Agree on sample coverage and review scope, record findings and identify issues that need further testing."
  ],
  [
    "Remediate and review",
    "Carry out agreed fixes or provide prioritized recommendations, document limitations and support the handoff."
  ]
]
const questions = [
  [
    "Can you help with Section 508 document preparation?",
    "Yes. We can agree on document review, remediation support and accessible publishing guidance based on your requirements."
  ],
  [
    "Do you guarantee legal compliance or provide certification?",
    "No. We provide scoped technical assistance and findings, not legal advice, a formal certification, or a guarantee of compliance."
  ],
  [
    "What should we send for a quote?",
    "Provide document types and approximate quantities, the relevant requirements, timeline and a non-confidential example if available."
  ]
]
const related = [
  [
    "SharePoint development and modernization",
    "/solutions/sharepoint-development"
  ],
  [
    "Digital accessibility services",
    "/services#digital-accessibility"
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
  name: "Digital accessibility and Section 508 support",
  description,
  url: siteUrl + path,
  provider: { '@id': siteUrl + '/#organization' },
  areaServed: [{ '@type': 'State', name: 'Virginia' }, { '@type': 'Country', name: 'United States' }],
  serviceType: "Digital accessibility and Section 508 support",
}

export default function ServicePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-2 text-sm text-neutral-light">
          <Link href="/" className="text-primary hover:underline">Home</Link><span aria-hidden="true">/</span>
          <Link href="/solutions" className="text-primary hover:underline">Service packages</Link><span aria-hidden="true">/</span>
          <span aria-current="page">Digital accessibility and Section 508 support</span>
        </nav>
        <h1 className="max-w-4xl text-4xl font-extrabold leading-tight text-white sm:text-5xl">Digital accessibility and Section 508 support</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-neutral-light">Help make digital documents, websites and SharePoint content easier for people with disabilities to use. CivicSpan&apos;s founder participated in VDOT&apos;s Section 508 compliance work and completed group web accessibility training for content creators.</p>
        <p className="mt-4 text-sm leading-7 text-neutral-light">Based in Fredericksburg, Virginia. Remote engagements available by scope. Virginia SWaM certified woman-owned small business (#845315).</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/contact" className="rounded-lg bg-primary px-5 py-3 font-bold text-dark hover:bg-primary-dark">Request a scope and quote</Link>
          <a href={"mailto:info@civicspanitgroup.com?subject=" + encodeURIComponent("Digital accessibility and Section 508 support quote request")} className="rounded-lg border border-primary/40 px-5 py-3 font-bold text-primary hover:bg-primary/10">Email CivicSpan</a>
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
        <p className="mt-6 max-w-4xl leading-7 text-neutral-light">Work is quote-based and limited to the agreed files, pages, standards and test scope. Accessibility is an ongoing responsibility. CivicSpan does not promise formal compliance certification or guarantee that every issue will be identified.</p>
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
