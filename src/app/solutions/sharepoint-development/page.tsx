import type { Metadata } from 'next'
import Link from 'next/link'
import Hero from '@/components/Hero'
import { pageMetadata, siteUrl } from '@/lib/seo'
import SharePointDemo from './SharePointDemo'

const title = 'SharePoint Development & Modernization | CivicSpan IT Group'
const description = 'Custom SharePoint Online lists, JSON formatting, team workspaces, intranets and modernization for businesses, engineering teams and government organizations. See examples and scoped starting prices.'
export const metadata: Metadata = pageMetadata(title, description, '/solutions/sharepoint-development')

const packages = [
  {
    title: 'List Makeover',
    price: '$650',
    audience: 'Make one existing list easier to read and use.',
    scope: ['One list with up to eight fields', 'One view and up to two JSON column formats', 'Review, one revision and a short handoff'],
  },
  {
    title: 'Project & Operations Tracker',
    price: '$1,500',
    audience: 'Bring tasks, ownership and deadlines into focus.',
    scope: ['Up to two lists and three filtered views', 'Status formatting and a summary page using native web parts', 'Sample data, testing and owner instructions'],
  },
  {
    title: 'Team Workspace',
    price: '$2,950',
    audience: 'Give a department one organized place to work.',
    scope: ['One modern SharePoint Online site', 'Up to three lists or libraries, with views and navigation', 'Agreed access groups, owner training and documentation'],
  },
  {
    title: 'Intranet Starter',
    price: '$6,500',
    audience: 'Create an internal home for news, resources and teams.',
    scope: ['One communication site and up to three department pages', 'Branding, navigation and up to three lists or libraries', 'One training session, testing and administrator handoff'],
  },
  {
    title: 'SharePoint Health Review',
    price: '$1,250',
    audience: 'Understand what needs to be fixed before you rebuild.',
    scope: ['Review up to three existing sites', 'Assess organization, sharing and permissions with approved access', 'Written findings and prioritized action plan; remediation separate'],
  },
  {
    title: 'Team Training',
    price: '$350',
    audience: 'Help site owners maintain what they build.',
    scope: ['Two-hour remote, instructor-led session for up to 12 attendees', 'List formatting, site organization or owner basics', 'Walkthrough and practice examples'],
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'SharePoint Development & Modernization',
  serviceType: 'SharePoint Online development and consulting',
  description,
  url: `${siteUrl}/solutions/sharepoint-development`,
  provider: { '@id': `${siteUrl}/#organization` },
  areaServed: 'United States',
}

export default function SharePointDevelopmentPage() {
  const mail = 'mailto:info@civicspanitgroup.com?subject=' + encodeURIComponent('SharePoint development scope request')
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero title="SharePoint that works the way your team works." description="Turn ordinary lists, document libraries and internal sites into clear, useful tools. CivicSpan builds and modernizes SharePoint Online for the people who use it every day." />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <h2 className="text-3xl font-extrabold text-white">Better organization. Less searching.</h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-neutral-light">
              CivicSpan founder Keisha Ruffner brings firsthand experience developing SharePoint solutions in Virginia&apos;s public sector and helping colleagues build their own sites. We create practical interfaces using SharePoint&apos;s native tools, including JSON list formatting, and document the setup so your team can maintain it.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="#packages" className="rounded-lg bg-primary px-5 py-3 font-bold text-dark hover:bg-primary-dark focus-visible:ring-2 focus-visible:ring-white">See pricing</Link>
              <Link href="#examples" className="rounded-lg border border-primary/40 px-5 py-3 font-semibold text-primary hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-primary">Try the examples</Link>
            </div>
          </div>
          <aside className="rounded-2xl border border-primary/25 bg-dark-secondary/90 p-6 sm:p-8">
            <p className="text-sm font-medium text-neutral-muted">Specialized SharePoint development</p>
            <p className="mt-2 text-4xl font-extrabold tabular-nums text-white">$165<span className="text-base font-semibold text-neutral-muted"> / hour</span></p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-light">For custom JSON formatting, list design and SharePoint site development. General IT consulting remains $135/hour. Defined projects can be quoted at a fixed price.</p>
            <p className="mt-5 border-t border-white/10 pt-4 text-sm text-primary font-semibold">Virginia SWaM Certified Woman-Owned Small Business (#845315)</p>
          </aside>
        </div>
      </section>
      <section id="examples" className="scroll-mt-28 border-y border-white/10 bg-dark-secondary/60">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <h2 className="text-3xl font-extrabold text-white">Explore example solutions</h2>
          <p className="mt-3 max-w-3xl text-neutral-light">Choose an industry, filter the records, and switch between plain and formatted lists. These browser-based demonstrations use fictional data and are not connected to a SharePoint tenant or a customer system.</p>
          <SharePointDemo />
        </div>
      </section>
      <section id="packages" className="scroll-mt-28 mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-extrabold text-white">SharePoint packages</h2>
        <p className="mt-3 max-w-3xl text-neutral-light">Start with one list or build a workspace. We confirm scope, requirements and access before providing a written quote.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <article key={pkg.title} className="flex h-full flex-col rounded-2xl border border-green-500/20 bg-dark-secondary/90 p-6">
              <h3 className="text-xl font-bold text-white">{pkg.title}</h3>
              <p className="mt-2 text-sm text-neutral-light">{pkg.audience}</p>
              <p className="mt-5 text-sm text-neutral-muted">Starting at</p>
              <p className="text-3xl font-extrabold text-primary tabular-nums">{pkg.price}</p>
              <ul className="mb-5 mt-5 space-y-3 border-t border-white/10 pt-5 text-sm text-neutral-light">
                {pkg.scope.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="font-bold text-primary">✓</span><span>{item}</span></li>)}
              </ul>
              <a href={'mailto:info@civicspanitgroup.com?subject=' + encodeURIComponent('SharePoint scope request: ' + pkg.title)} className="mt-auto rounded-lg border border-primary/40 px-4 py-2.5 text-center font-semibold text-primary hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-primary">Request scope</a>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-neutral-muted">Prices in USD for the listed remote scope. Licensing, content migration, premium connectors, Power Apps, complex Power Automate workflows, third-party software, travel, custom SPFx code and additional work are quoted separately. Existing SharePoint Online access and appropriate customer authorization are required. On-premises environments and version compatibility are reviewed before quoting.</p>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="rounded-2xl border border-green-500/20 bg-dark-secondary/90 p-7 sm:p-10">
          <h2 className="text-2xl font-bold text-white">Tell us what you want to improve.</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-neutral-light">Share the number of sites and users, what is difficult today, your timeline, and whether you use SharePoint Online or an on-premises version. Please do not send credentials or confidential customer data.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-lg bg-primary px-5 py-3 font-bold text-dark hover:bg-primary-dark">Request a proposal</Link>
            <a href={mail} className="rounded-lg border border-primary/40 px-5 py-3 font-bold text-primary hover:bg-primary/10">Email CivicSpan</a>
            <a href="tel:+15407602020" className="self-center font-semibold text-neutral-light hover:text-primary">(540) 760-2020</a>
          </div>
        </div>
      </section>
    </>
  )
}
