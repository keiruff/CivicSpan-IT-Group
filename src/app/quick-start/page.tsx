import type { Metadata } from 'next'
import Link from 'next/link'
import { siteUrl } from '@/lib/seo'

const title = 'Quick Start IT Services and Quotes | CivicSpan IT Group'
const description = 'Get a ProjectWise health check, government or business hardware quote, or Microsoft 365 security review from CivicSpan IT Group, a Virginia SWaM-certified small business.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/quick-start` },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/quick-start`,
    siteName: 'CivicSpan IT Group',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/social-card.png', width: 1200, height: 630, alt: 'CivicSpan IT Group' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/social-card.png'] },
}

const offers = [
  {
    audience: 'Engineering and AEC firms',
    title: 'ProjectWise Datasource & Folder Health Check',
    description: 'Identify permission, local cache, workspace and datasource problems that slow down your engineering team.',
    deliverables: [
      'Datasource, folder access and client configuration review',
      'Cache, workspace paths and relevant Bentley integration checks',
      'Written findings and prioritized remediation recommendations',
    ],
    pricing: 'Starting at $1,500',
    timing: 'Target: one week after scope and access are agreed.',
    primary: { href: '/solutions/projectwise-health-check', label: 'View scope and request quote' },
    secondary: { href: '/contact', label: 'Discuss your environment' },
  },
  {
    audience: 'Government agencies & prime contractors',
    title: 'Public-Sector IT Procurement Quotes',
    description: 'Send your bill of materials (BOM), part numbers or equipment requirements for an itemized quote through our supplier network.',
    deliverables: [
      'Dell, Cisco, Epson, Ergotron and TD SYNNEX sourcing',
      'Product availability, quantities and delivery options',
      'Virginia SWaM-certified procurement and teaming support',
    ],
    pricing: 'Itemized pricing on request',
    timing: 'Target: initial quote response within 24 hours on business days, subject to availability.',
    primary: { href: '/hardware-quote', label: 'Request a hardware quote' },
    secondary: { href: '/capabilities', label: 'View procurement capabilities' },
  },
  {
    audience: 'Small businesses and nonprofits',
    title: 'Microsoft 365 & Entra Security Baseline Review',
    description: 'Find risky account, access and sharing settings before they become security incidents.',
    deliverables: [
      'Multi-factor authentication (MFA) and administrator roles',
      'SharePoint and Teams sharing and file permissions',
      'Findings report and prioritized security recommendations',
    ],
    pricing: 'Fixed-scope quote',
    timing: 'Target: 48 hours for an agreed baseline review once access is available.',
    primary: { href: '/contact', label: 'Request a security review' },
    secondary: { href: '/services', label: 'Explore Microsoft 365 services' },
  },
]

export default function QuickStartPage() {
  return (
    <>
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.18),transparent_65%)]" />
        <div className="relative mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-primary">Quick Start</p>
          <h1 className="mb-5 max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Get your next IT project moving.
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-neutral-light sm:text-xl">
            Choose a focused service or request an equipment quote. CivicSpan helps engineering teams, government buyers and businesses take the next step with a clear scope and written pricing.
          </p>
          <p className="mt-6 text-sm font-semibold text-primary">Virginia SWaM Certified #845315 | CivicSpan IT Group</p>
        </div>
      </section>

      <section aria-label="Quick start services" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {offers.map((offer) => (
            <article key={offer.title} className="flex flex-col rounded-2xl border border-green-500/25 bg-dark-secondary/95 p-6 shadow-xl sm:p-8">
              <p className="mb-3 text-xs font-bold uppercase tracking-wide text-primary">{offer.audience}</p>
              <h2 className="mb-4 text-2xl font-extrabold leading-tight text-white">{offer.title}</h2>
              <p className="mb-5 leading-relaxed text-neutral-light">{offer.description}</p>
              <ul className="mb-6 space-y-3 border-t border-white/10 pt-5 text-sm leading-relaxed text-neutral-light">
                {offer.deliverables.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="font-bold text-primary">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto border-t border-white/10 pt-5">
                <p className="text-xl font-extrabold text-white">{offer.pricing}</p>
                <p className="mb-5 mt-2 text-sm leading-relaxed text-neutral-muted">{offer.timing}</p>
                <Link href={offer.primary.href} className="block rounded-lg bg-primary px-4 py-3 text-center text-sm font-bold text-dark transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                  {offer.primary.label}
                </Link>
                <Link href={offer.secondary.href} className="mt-3 block rounded-lg px-3 py-2 text-center text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  {offer.secondary.label}
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-neutral-muted">
          Starting prices and turnaround targets are subject to confirmed scope, access, availability, equipment, licensing and delivery requirements. We provide a written quote before work begins.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="rounded-2xl border border-green-500/20 bg-dark-secondary/90 p-7 sm:p-10">
          <h2 className="mb-3 text-2xl font-bold text-white">Not sure where to start?</h2>
          <p className="mb-6 max-w-2xl leading-relaxed text-neutral-light">
            Tell us what you need, including your goals, timeline and any equipment or systems involved. We will help identify the right next step.
          </p>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link href="/contact" className="rounded-lg bg-primary px-5 py-3 text-sm font-bold text-dark hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              Contact CivicSpan
            </Link>
            <a href="mailto:info@civicspanitgroup.com" className="break-all font-semibold text-primary hover:underline">info@civicspanitgroup.com</a>
          </div>
        </div>
      </section>
    </>
  )
}
