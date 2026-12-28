import HealthCheck from './HealthCheck'
import { pageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = pageMetadata("Virginia IT & Microsoft 365 Support | CivicSpan", "Get ProjectWise, Microsoft 365 and engineering IT support from CivicSpan, a SWaM-certified IT firm in Fredericksburg, Virginia.", "/")

const lifecycleSteps = [
  { step: 'Plan', service: 'What needs upgrading?', href: '/services#infrastructure-technology-operations' },
  { step: 'Buy', service: 'Compare prices before ordering.', href: '/topics/dell' },
  { step: 'Set up', service: 'Test one machine first.', href: '/services#managed-infrastructure-services' },
  { step: 'Secure', service: 'Check who gets access.', href: '/topics/entra-id-consulting' },
  { step: 'Document', service: 'Write down what changed.', href: '/services#training' },
  { step: 'Maintain', service: 'Schedule updates around deadlines.', href: '/services#managed-infrastructure-services' },
  { step: 'Upgrade', service: 'Check which devices qualify.', href: '/blog/how-to-prepare-for-a-windows-11-upgrade' },
  { step: 'Review', service: 'What still runs slowly?', href: '/infrastructure-technology-operations' },
]

type ServiceCard = {
  title: string
  body: string
  href: string
  bullets?: string[]
}

const serviceCards: ServiceCard[] = [
  {
    title: 'ProjectWise & CAD Support',
    body: 'We troubleshoot Bentley files and workspaces.',
    bullets: ['Missing references', 'Access errors', 'Slow checkouts', 'OpenRoads crashes'],
    href: '/topics/projectwise',
  },
  {
    title: 'Microsoft 365 & Cloud Setup',
    body: 'Get email, Teams, SharePoint and Azure ready for new hires.',
    href: '/services#managed-infrastructure-services',
  },
  {
    title: 'Hardware Quotes (Dell, Cisco, Epson, Ergotron)',
    body: 'Send model numbers or tell us what needs replacing.',
    href: '/hardware-quote',
  },
  {
    title: 'IT Documentation & SOPs',
    body: 'We write instructions the next person can follow without calling you.',
    href: '/services#training',
  },
]

// Keep both planning links in the existing grid without listing the same services twice.
const planningQuestions: ServiceCard[] = [
  {
    title: 'Can we keep our PCs?',
    body: 'We test your software on existing PCs first.',
    href: '/services#infrastructure-technology-operations',
  },
  {
    title: 'Who handles updates?',
    body: 'We flag failed updates and show you which machines need attention.',
    href: '/services#managed-infrastructure-services',
  },
]

export default function HomePage() {
  return (
    <>
      <HealthCheck />
      <section aria-labelledby="procurement-banner-heading" className="border-b border-slate-700 bg-slate-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-5 text-center md:flex-row md:text-left">
          <div>
            <h2 id="procurement-banner-heading" className="font-bold text-white">
              Working on a bid?
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-200">
              Send the specs, bid deadline and any Virginia SWaM requirements.
            </p>
          </div>
          <Link href="/hardware-quote" className="w-full shrink-0 rounded-lg bg-blue-700 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto">
            Get a Custom Hardware Quote <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>



      {/* Founder Year in Review */}
      <section aria-labelledby="home-year-review-title" className="px-5 pb-10 sm:px-6">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-amber-200/25 bg-[#10261e] shadow-lg shadow-black/20 sm:grid-cols-[11rem_1fr] lg:grid-cols-[15rem_1fr_auto] lg:items-center">
          <Image
            src="/year-in-review/cover.jpg"
            alt="Golden-wave cover for Keisha Ruffner’s 2026 Year in Review"
            width={1536}
            height={1024}
            sizes="(min-width: 1024px) 15rem, (min-width: 640px) 11rem, 100vw"
            className="h-auto w-full object-cover sm:aspect-[3/2]"
          />
          <div className="px-6 pb-1 pt-5 sm:py-5">
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">Keisha Ruffner, founder</p>
            <h2 id="home-year-review-title" className="text-2xl font-extrabold leading-tight text-white">
              2026: The Year I Bet on Myself
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">
              I started CivicSpan in May. Here’s how my first year went.
            </p>
          </div>
          <div className="px-6 pb-5 pt-3 sm:col-start-2 sm:pt-0 lg:col-start-auto lg:p-6">
            <a href="/year-in-review" className="inline-flex w-full items-center justify-center rounded-lg bg-amber-300 px-5 py-3 text-center text-sm font-bold text-slate-950 transition hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 lg:w-auto">
              Explore the Year in Review
            </a>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-y border-white/5 bg-dark/30 py-8 px-4">
        <p className="text-neutral-light max-w-4xl mx-auto text-sm sm:text-base font-medium text-center mb-6">
          I built CivicSpan for teams that can’t lose a day to a login issue.
        </p>
        <p className="text-neutral-muted text-xs sm:text-sm text-center mb-6">
          Serving the Mid-Atlantic from Fredericksburg, Virginia.
        </p>

        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4">
          {[
            'Woman-Owned Small Business',
            'Virginia SWaM Certified',
            'eVA Registered Vendor',
            'SAM.gov Registered',
            'Dell Technologies Partner',
          ].map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center px-4 py-2 rounded-full border border-green-500/25 bg-dark-secondary text-neutral-light text-xs sm:text-sm font-semibold"
            >
              {badge}
            </span>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mt-10 rounded-2xl border border-green-500/15 bg-dark-secondary/60 p-6 sm:p-8 text-left">
          <p className="text-primary font-bold text-xs sm:text-sm tracking-wider uppercase mb-3">
            Hardware
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
            One equipment list. One contact.
          </h2>
          <p className="text-neutral-light text-sm sm:text-base leading-relaxed mb-6">
            We check stock first. You get clear quotes, fast shipping, and full warranty support.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
            {[
              { icon: '🖥️', title: 'Dell Technologies Partner', body: 'Price laptops, workstations and servers.', logo: '/dell-technologies-authorized-partner.svg' },
              { icon: '🖨️', title: 'Epson Authorized Partner', body: 'Print and scan full-size plans.', logo: '/epson-logo.svg' },
              { icon: '🌐', title: 'Cisco Partner', body: 'Connect your office with switches, routers and Wi-Fi.', logo: '/cisco-partner-logo.svg' },
              { icon: '🧍', title: 'Ergotron Partner', body: 'Mount monitors on desks or carts.', logo: '/ergotron-logo.svg' },
              { icon: '📦', title: 'TD SYNNEX Authorized Reseller', body: 'Ask about other hardware and software.' },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                {item.logo ? (
                  <span className="flex h-10 w-20 flex-shrink-0 items-center justify-center rounded-md bg-white px-2 py-1.5">
                    <Image
                      src={item.logo}
                      alt={`${item.title} logo`}
                      width={120}
                      height={32}
                      className="h-auto max-h-6 w-full object-contain"
                    />
                  </span>
                ) : (
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                )}
                <div>
                  <h3 className="text-white font-bold text-sm mb-1">{item.title}</h3>
                  <p className="text-neutral-muted text-sm leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>

          <Link href="/partners" className="inline-flex text-primary hover:text-white font-bold text-sm transition-colors">
            View vendor partnerships and procurement authorization →
          </Link>
        </div>
      </section>

      {/* Independent transport infrastructure research */}
      <section aria-labelledby="av-readiness-heading" className="px-5 py-12 sm:px-6">
        <div className="mx-auto max-w-6xl rounded-2xl border border-green-500/25 bg-dark-secondary/80 p-6 sm:p-9">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-primary">CivicSpan research</p>
          <h2 id="av-readiness-heading" className="text-2xl font-extrabold text-white sm:text-3xl">What do autonomous fleets need?</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-neutral-light sm:text-base">
            See our live 32-record Mid-Atlantic readiness tracker for fleet and infrastructure teams.
          </p>
          <p className="mt-3 text-sm text-neutral-muted">Independent research only, without operator affiliation or deployment approval.</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a href="https://keiruff.github.io/mid-atlantic-av-readiness/" className="inline-flex rounded-lg bg-primary px-5 py-3 text-sm font-bold text-dark transition hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
              Explore the live readiness tracker <span aria-hidden="true" className="ml-2">→</span>
            </a>
            <a href="https://github.com/keiruff/mid-atlantic-av-readiness" className="text-sm font-semibold text-primary hover:underline">View evidence data and source code</a>
            <a href="https://github.com/keiruff/mid-atlantic-av-readiness/releases/tag/v1.0.0" className="text-sm font-semibold text-primary hover:underline">View v1.0.0 release and field packet</a>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section id="outcomes" className="py-20 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="text-center mb-12">
          <p className="text-primary font-bold text-xs sm:text-sm tracking-wider uppercase mb-2">Services</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">What we do</h2>
          <p className="text-neutral-muted text-sm sm:text-base max-w-3xl mx-auto leading-relaxed mt-4">
            We fix the exact problem you’re facing—no bloated contracts.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...serviceCards, ...planningQuestions].map((card) => (
            <Link key={card.title} href={card.href} className="group">
              <article className="h-full rounded-2xl border border-green-500/15 bg-dark-secondary/80 p-8 hover:border-primary hover:-translate-y-1 transition-all duration-300">
                <h3 className="text-2xl font-extrabold text-white mb-3 group-hover:text-primary transition-colors">{card.title}</h3>
                <p className="text-neutral-muted text-sm leading-6">{card.body}</p>
                {card.bullets && (
                  <ul className="mt-4 space-y-2 list-disc pl-5 text-neutral-light text-sm leading-6">
                    {card.bullets.map((task) => <li key={task}>{task}</li>)}
                  </ul>
                )}
                <span className="text-primary font-bold text-sm mt-5 inline-block">View service →</span>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* CivicSpan Technology Lifecycle */}
      <section id="technology-lifecycle" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-bold text-xs sm:text-sm tracking-wider uppercase mb-2">How We Work</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">Replacing office laptops</h2>
          <p className="text-neutral-muted text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            Start with the apps your staff needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {lifecycleSteps.map((item, index) => (
            <Link key={item.step} href={item.href} className="group h-full">
              <article className="h-full rounded-2xl border border-green-500/15 bg-dark-secondary/80 p-6 hover:border-primary hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-primary font-extrabold text-xs tracking-[0.18em] uppercase">{String(index + 1).padStart(2, '0')}</span>
                  <span className="text-neutral-muted text-xl">{index < lifecycleSteps.length - 1 ? '↓' : '↻'}</span>
                </div>
                <h3 className="text-2xl font-extrabold text-white mb-3 group-hover:text-primary transition-colors">{item.step}</h3>
                <p className="text-neutral-muted text-sm leading-6">{item.service}</p>
              </article>
            </Link>
          ))}
        </div>

      </section>

      {/* SEO Topic Clusters */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="text-center mb-12">
          <p className="text-primary font-bold text-xs sm:text-sm tracking-wider uppercase mb-2">IT guides</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Want to try it yourself?</h2>
          <p className="text-neutral-muted text-sm sm:text-base max-w-3xl mx-auto leading-relaxed mt-4">
            Pick a starting point.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {[
            { title: 'Planning guides', body: 'Estimate your license needs.', href: '/pillars', action: 'Browse IT Guides' },
            { title: 'Editable SOPs', body: 'Adapt templates for your organization’s internal use only. No transfers, resale, public posting or outside distribution.', href: 'https://shop.civicspanitgroup.com/collections/digital-it-templates', action: 'Shop SOP Templates' },
            { title: 'By product', body: 'Find Microsoft, Dell and ProjectWise guides.', href: '/topics', action: 'Explore Platform Topics' },
            { title: 'By location', body: 'Check Mid-Atlantic coverage.', href: '/locations', action: 'Check Service Areas' },
            { title: 'Common fixes', body: 'Troubleshoot email and ProjectWise.', href: '/blog', action: 'View Troubleshooting' },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="group">
              <article className="h-full rounded-2xl border border-green-500/15 bg-dark-secondary/80 p-8 hover:border-primary hover:-translate-y-1 transition-all duration-300">
                <h3 className="text-2xl font-extrabold text-white mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-neutral-muted text-sm leading-6">{item.body}</p>
                <span className="text-primary font-bold text-sm mt-5 inline-block">{item.action} →</span>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* AI Readiness */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="rounded-[28px] border border-green-500/15 bg-[radial-gradient(circle_at_50%_0%,rgba(34,197,94,0.12),transparent_40%),rgba(15,23,42,0.85)] p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
            <div>
              <p className="text-primary font-bold text-xs sm:text-sm tracking-wider uppercase mb-3">Microsoft 365</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Who can see your files?</h2>
              <p className="text-neutral-light text-sm sm:text-base leading-relaxed mb-6">
                Before you turn on AI search, check who can open payroll files.
              </p>
              <Link href="/services#ai-readiness-foundations" className="inline-flex items-center gap-1.5 text-primary font-bold text-sm hover:underline">
                Explore AI readiness foundations <span>&rarr;</span>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                'Settings',
                'Old accounts',
                'Recovery steps',
                'Unmanaged devices',
                'Shared links',
                'Urgent fixes',
              ].map((item) => (
                <div key={item} className="rounded-xl border border-green-500/15 bg-dark-secondary/80 p-4 text-neutral-light text-sm flex items-start gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 pt-10 border-t border-green-500/20">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">What we check</h3>
            <p className="text-neutral-light leading-relaxed mb-6">You approve changes before we make them.</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <li className="rounded-xl border border-green-500/15 bg-dark-secondary/80 p-5"><h4 className="text-primary font-bold mb-3">Entra ID</h4><p className="text-neutral-light text-sm leading-relaxed">Who still has admin rights?</p></li>
              <li className="rounded-xl border border-green-500/15 bg-dark-secondary/80 p-5"><h4 className="text-primary font-bold mb-3">SharePoint &amp; Teams</h4><p className="text-neutral-light text-sm leading-relaxed">Where do old sharing links lead?</p></li>
              <li className="rounded-xl border border-green-500/15 bg-dark-secondary/80 p-5"><h4 className="text-primary font-bold mb-3">Sign-ins</h4><p className="text-neutral-light text-sm leading-relaxed">Which accounts can skip MFA?</p></li>
              <li className="rounded-xl border border-green-500/15 bg-dark-secondary/80 p-5"><h4 className="text-primary font-bold mb-3">Contractors</h4><p className="text-neutral-light text-sm leading-relaxed">Does access end when the job does?</p></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Why CivicSpan, enriched 2-column */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="rounded-3xl border border-green-500/15 bg-dark-secondary/60 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Left column, headline */}
            <div className="p-10 sm:p-14 border-b md:border-b-0 md:border-r border-white/5 flex flex-col justify-center">
              <p className="text-primary font-bold text-xs sm:text-sm tracking-wider uppercase mb-3">
                Why CivicSpan
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">
                I know ProjectWise firsthand.
              </h2>
              <p className="text-neutral-light text-sm sm:text-base leading-relaxed">
                I’m Keisha Ruffner. I managed file access for engineers designing Virginia’s roads.
              </p>
            </div>

            {/* Right column, differentiators */}
            <div className="p-10 sm:p-14 space-y-6">
              {[
                { icon: '⚡', title: 'Direct answers', body: 'We explain error messages in plain English.' },
                { icon: '🏛️', title: 'Engineering experience', body: 'We know how engineering teams actually work.' },
                { icon: '📋', title: 'Handoff notes', body: 'You’ll know what changed and why.' },
                { icon: '🛡️', title: 'Virginia SWaM', body: 'Need a woman-owned subcontractor for a Virginia bid?' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <h3 className="text-white font-bold text-sm mb-1">{item.title}</h3>
                    <p className="text-neutral-muted text-sm leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
              <div className="mt-6 flex flex-wrap gap-4"><Link href="/why-civicspan" className="text-primary text-sm font-bold hover:underline">About CivicSpan</Link><a href="/year-in-review" className="text-amber-300 text-sm font-bold hover:underline">Founder’s 2026 Year in Review</a><Link href="/tools-and-utilities" className="text-primary text-sm font-bold hover:underline">View our software tools</Link></div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Support, enriched cards */}
      <section className="py-20 px-6 max-w-7xl mx-auto text-center border-t border-white/5">
        <p className="text-primary font-bold text-xs sm:text-sm tracking-wider uppercase mb-2">Teams</p>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
          Who we help
        </h2>
        <p className="text-neutral-muted text-sm sm:text-base max-w-3xl mx-auto leading-relaxed mb-12">
          Questions we hear
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 text-left">
          {[
            {
              icon: '⚙️',
              title: 'Engineers',
              body: 'Where did my references go?',
              href: '/who-we-support',
            },
            {
              icon: '🏛️',
              title: 'Agencies & contractors',
              body: 'Can you quote this exact model?',
              href: '/who-we-support',
            },
            {
              icon: '🏪',
              title: 'Small businesses',
              body: 'Can we share one inbox?',
              href: '/who-we-support',
            },
            {
              icon: '🤝',
              title: 'Nonprofits',
              body: 'How do volunteers share files safely?',
              href: '/who-we-support',
            },
          ].map((card) => (
            <Link key={card.title} href={card.href} className="group">
              <div className="bg-white/5 border border-white/8 py-8 px-6 rounded-xl hover:border-primary/50 hover:shadow-lg hover:shadow-green-500/5 transition-all duration-300 h-full flex flex-col">
                <span className="text-3xl mb-3 block">{card.icon}</span>
                <h3 className="font-bold text-neutral-light text-base mb-2">{card.title}</h3>
                <p className="text-neutral-muted text-sm leading-relaxed flex-1">{card.body}</p>
                <span className="text-primary text-xs font-semibold mt-4 inline-flex items-center gap-1 group-hover:underline">
                  Learn more <span>&rarr;</span>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <Link
          href="/who-we-support"
          className="inline-block px-8 py-3 bg-transparent border-2 border-primary hover:bg-primary/10 text-primary rounded-lg font-bold transition-all duration-300 hover:-translate-y-0.5"
        >
          See Who We Support
        </Link>
      </section>

      {/* Internship Program */}
      <section className="px-6 py-16 max-w-7xl mx-auto border-t border-white/5">
        <div className="rounded-2xl border border-green-500/20 bg-[radial-gradient(circle_at_top_right,rgba(34,197,94,0.12),transparent_52%),rgba(15,23,42,0.8)] p-7 sm:p-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-primary font-bold text-xs tracking-wider uppercase mb-2">Student Innovators</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">Learning on the job</h2>
            <p className="text-neutral-light text-sm sm:text-base leading-relaxed">Students test software and show a mentor how to reproduce bugs.</p>
          </div>
          <Link href="/workforce-development" className="inline-flex shrink-0 items-center justify-center px-6 py-3 bg-primary hover:bg-primary-dark text-dark font-bold rounded-lg transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark">Explore Workforce Development <span aria-hidden="true" className="ml-1">→</span></Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 text-center border-t border-white/5 bg-gradient-to-t from-dark/60 to-transparent">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
          What’s holding you up?
        </h2>
        <p className="text-neutral-light text-sm sm:text-base leading-relaxed mb-8 max-w-xl mx-auto">
          Tell us what happened and your deadline.
        </p>
        <Link
          href="/contact"
          className="inline-block px-8 py-4 bg-primary hover:bg-primary-dark text-dark font-bold rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-green-500/25"
        >
          Request IT Consulting
        </Link>
      </section>
    </>
  )
}
