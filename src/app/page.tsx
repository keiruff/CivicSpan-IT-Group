import { pageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = pageMetadata("Engineering IT & Microsoft 365 Support in Virginia | CivicSpan IT Group", "Virginia SWaM-certified IT support for ProjectWise, Bentley, Microsoft 365, Entra ID governance and government procurement. Based in Fredericksburg, serving the Mid-Atlantic.", "/")

const lifecycleSteps = [
  { step: 'Plan', service: 'Assessments & Roadmaps', href: '/services#infrastructure-technology-operations' },
  { step: 'Procure', service: 'Dell Procurement & Deployment', href: '/topics/dell' },
  { step: 'Deploy', service: 'Microsoft 365, Endpoint Deployment', href: '/services#managed-infrastructure-services' },
  { step: 'Secure', service: 'Identity, Cloud Security', href: '/topics/entra-id-consulting' },
  { step: 'Document', service: 'SOPs, Runbooks, Knowledge Bases', href: '/services#training' },
  { step: 'Operate', service: 'Managed Services', href: '/services#managed-infrastructure-services' },
  { step: 'Modernize', service: 'Windows 11, Azure, Cloud Migration', href: '/blog/how-to-prepare-for-a-windows-11-upgrade' },
  { step: 'Repeat', service: 'Continuous improvement', href: '/infrastructure-technology-operations' },
]

const outcomeCards = [
  {
    title: 'Modern Workplace Deployment',
    body: 'Configure Microsoft 365, SharePoint, Teams, OneDrive, user accounts, MFA and Windows devices.',
    href: '/services#managed-infrastructure-services',
  },
  {
    title: 'Engineering Technology Support',
    body: 'Troubleshoot ProjectWise access, managed workspaces, cache problems, missing references and Bentley software configuration.',
    bullets: ['Bentley ProjectWise Datasource & User Permission Configuration', 'Managed ProjectWise Workspace Automation & Bentley Support', 'CADD Workstation Optimization & OpenRoads Designer Support', 'GIS Data Integration & Infrastructure Document Structuring'],
    href: '/topics/projectwise',
  },
  {
    title: 'Infrastructure Modernization',
    body: 'Windows 11 readiness, Azure migration planning, cloud support, technology refreshes, and roadmaps.',
    href: '/services#infrastructure-technology-operations',
  },
  {
    title: 'IT Documentation & Training',
    body: 'SOPs, runbooks, onboarding guides, knowledge bases, CMDB planning, and recovery documentation.',
    href: '/services#training',
  },
  {
    title: 'Managed Infrastructure',
    body: 'Ongoing device maintenance, Microsoft 365 administration, patch planning and asset records.',
    href: '/services#managed-infrastructure-services',
  },
  {
    title: 'Hardware Procurement',
    body: 'Source engineering workstations, laptops, network equipment, printers and ergonomic accessories with itemized quotes.',
    href: '/hardware-quote',
  },
]

export default function HomePage() {
  return (
    <>
      <section aria-labelledby="procurement-banner-heading" className="border-b border-slate-700 bg-slate-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-5 text-center md:flex-row md:text-left">
          <div>
            <h2 id="procurement-banner-heading" className="font-bold text-white">
              Bidding on Infrastructure or Public-Sector Contracts?
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-200">
              Request itemized hardware quotes for Dell, Cisco, Epson, and Ergotron, plus additional products sourced through TD SYNNEX. Share your specifications, delivery timeline, and Virginia SWaM participation goals.
            </p>
          </div>
          <Link href="/hardware-quote" className="w-full shrink-0 rounded-lg bg-blue-700 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto">
            Get a Custom Hardware Quote <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative min-h-[560px] flex flex-col justify-center items-center text-center px-4 py-20 md:py-36 bg-transparent overflow-hidden">
        {/* Radial glow behind hero text */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(34,197,94,0.12),transparent)]" />
        <div className="max-w-4xl mx-auto flex flex-col items-center relative z-10">
          <p className="text-primary font-bold text-xs sm:text-sm tracking-wider uppercase mb-4 animate-fade-in">
            Virginia SWaM-Certified Technology Partner
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight max-w-5xl tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]">
            Specialized IT for the Organizations Building America&apos;s Infrastructure
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-neutral-light max-w-3xl leading-relaxed mb-8 drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
            CivicSpan supports engineering firms, government contractors, and public agencies with Bentley ProjectWise administration, Microsoft 365, cloud infrastructure, engineering workstation deployment, and multi-vendor hardware procurement.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/services"
              className="px-8 py-3.5 bg-primary hover:bg-primary-dark text-dark font-bold rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-green-500/25 w-full sm:w-auto text-center"
            >
              Explore IT Services
            </Link>
            <Link
              href="/hardware-quote"
              className="px-8 py-3.5 bg-transparent border-2 border-primary hover:bg-primary/10 text-primary rounded-lg font-bold transition-all duration-300 hover:-translate-y-0.5 w-full sm:w-auto text-center"
            >
              Request a Procurement Quote
            </Link>
          </div>
          <Link href="/capabilities" className="mt-6 text-sm font-semibold text-primary hover:underline">
            View Government Contracting &amp; Teaming Capabilities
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
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">A Message from the Founder</p>
            <h2 id="home-year-review-title" className="text-2xl font-extrabold leading-tight text-white">
              2026: The Year I Bet on Myself
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">
              Discover the journey behind CivicSpan—from engineering technology and entrepreneurship to education, mentorship, and the future we&apos;re building.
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
          Founded by a transportation technology specialist, CivicSpan understands the systems behind engineering project delivery.
        </p>
        <p className="text-neutral-muted text-xs sm:text-sm text-center mb-6">
          Headquartered in Fredericksburg, Virginia, serving clients across the Mid-Atlantic region.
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
            Multi-Vendor Procurement
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
            Multi-Vendor Procurement, One Point of Contact
          </h2>
          <p className="text-neutral-light text-sm sm:text-base leading-relaxed mb-6">
            Send us a bill of materials or equipment requirements. We coordinate available products, configurations, warranties, lead times, and itemized quotes through Dell, Cisco, Epson, Ergotron, and TD SYNNEX channels. Authorization and availability are confirmed for each opportunity.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
            {[
              { icon: '🖥️', title: 'Dell Technologies Partner', body: 'Business laptops, workstations, docks, monitors and servers', logo: '/dell-technologies-authorized-partner.svg' },
              { icon: '🖨️', title: 'Epson Authorized Partner', body: 'Business printers, scanners and large-format imaging', logo: '/epson-logo.svg' },
              { icon: '🌐', title: 'Cisco Partner', body: 'Switches, routers and wireless networking equipment', logo: '/cisco-partner-logo.svg' },
              { icon: '🧍', title: 'Ergotron Partner', body: 'Monitor arms, mobile carts and ergonomic workspace equipment', logo: '/ergotron-logo.svg' },
              { icon: '📦', title: 'TD SYNNEX Authorized Reseller', body: 'Additional commercial hardware and software sourcing' },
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
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-primary">CivicSpan Research &amp; Engineering</p>
          <h2 id="av-readiness-heading" className="text-2xl font-extrabold text-white sm:text-3xl">Autonomous Mobility &amp; Infrastructure Readiness</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-neutral-light sm:text-base">
            Explore CivicSpan&apos;s independent, source-linked prototype for fleet, infrastructure and policy teams. The v1.0.0 Mid-Atlantic Baseline contains 32 evidence records covering Virginia, D.C., Maryland and Pennsylvania: operating authority, municipal curb and right-of-way research, depot power, connectivity and reporting dependencies. Built from public sources by our Virginia-based engineering IT practice.
          </p>
          <p className="mt-3 text-sm text-neutral-muted">Research only; no operator affiliation, deployment approval or site readiness is implied.</p>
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
          <p className="text-primary font-bold text-xs sm:text-sm tracking-wider uppercase mb-2">Business Outcomes</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">IT Services for Engineering and Business Teams</h2>
          <p className="text-neutral-muted text-sm sm:text-base max-w-3xl mx-auto leading-relaxed mt-4">
            Choose support for a specific application, a deployment project, or ongoing maintenance. Each engagement is scoped to the systems, users and deliverables involved.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {outcomeCards.map((card) => (
            <Link key={card.title} href={card.href} className="group">
              <article className="h-full rounded-2xl border border-green-500/15 bg-dark-secondary/80 p-8 hover:border-primary hover:-translate-y-1 transition-all duration-300">
                <h3 className="text-2xl font-extrabold text-white mb-3 group-hover:text-primary transition-colors">{card.title}</h3>
                <p className="text-neutral-muted text-sm leading-6">{card.body}</p>
                {'bullets' in card && card.bullets && (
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
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">The CivicSpan Technology Lifecycle</h2>
          <p className="text-neutral-muted text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            From reviewing your current systems to equipment purchasing, deployment, security, maintenance and replacement, we document decisions so your team can manage the technology after the engagement.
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
          <p className="text-primary font-bold text-xs sm:text-sm tracking-wider uppercase mb-2">Helpful IT Resources</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Find support by problem, platform, or location.</h2>
          <p className="text-neutral-muted text-sm sm:text-base max-w-3xl mx-auto leading-relaxed mt-4">
            Explore practical guides for Microsoft 365, Dell deployment, ProjectWise troubleshooting, and Mid-Atlantic service areas.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {[
            { title: 'Areas of Expertise', body: 'Guides to Microsoft 365, engineering software, cloud infrastructure, IT documentation and technology planning.', href: '/pillars', action: 'Browse IT Guides' },
            { title: 'IT Templates & Shop', body: 'Explore editable IT SOP templates for common IT tasks and procedures.', href: 'https://shop.civicspanitgroup.com/collections/digital-it-templates', action: 'Shop SOP Templates' },
            { title: 'Microsoft, Dell & ProjectWise Topics', body: 'Troubleshooting and purchasing guides for Microsoft 365, SharePoint, Intune, Dell and ProjectWise.', href: '/topics', action: 'Explore Platform Topics' },
            { title: 'Location-Based IT Support', body: 'Support options for Fredericksburg, Richmond, Northern Virginia, Maryland, Pennsylvania, and ProjectWise support.', href: '/locations', action: 'Check Service Areas' },
            { title: 'Troubleshooting Guides', body: 'Guides for email access issues, slow ProjectWise, laptop deployments, Microsoft 365 security, and Windows 11 upgrades.', href: '/blog', action: 'View Troubleshooting' },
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
              <p className="text-primary font-bold text-xs sm:text-sm tracking-wider uppercase mb-3">AI Readiness</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Prepare Microsoft 365 for AI Adoption</h2>
              <p className="text-neutral-light text-sm sm:text-base leading-relaxed mb-6">
                Before enabling AI tools that can search company files, review who can access sensitive information. CivicSpan helps identify overly broad permissions, outdated accounts, unmanaged devices and missing documentation.
              </p>
              <Link href="/services#ai-readiness-foundations" className="inline-flex items-center gap-1.5 text-primary font-bold text-sm hover:underline">
                Explore AI readiness foundations <span>&rarr;</span>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                'Microsoft 365 configuration review',
                'Account and permissions review',
                'Administrator procedures and recovery guides',
                'Device and infrastructure readiness',
                'SharePoint and Teams sharing review',
                'Prioritized configuration recommendations',
              ].map((item) => (
                <div key={item} className="rounded-xl border border-green-500/15 bg-dark-secondary/80 p-4 text-neutral-light text-sm flex items-start gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 pt-10 border-t border-green-500/20">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">Microsoft 365 Security &amp; Access Review</h3>
            <p className="text-neutral-light leading-relaxed mb-6">A review can identify where staff, guests or automated tools have access beyond their roles. We document findings and recommend corrective actions; implementation depends on licensing, permissions and the agreed scope.</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <li className="rounded-xl border border-green-500/15 bg-dark-secondary/80 p-5"><h4 className="text-primary font-bold mb-3">Microsoft Entra ID &amp; Account Management</h4><p className="text-neutral-light text-sm leading-relaxed">Review administrative roles, inactive accounts and guest access. Document recommended changes before introducing AI tools.</p></li>
              <li className="rounded-xl border border-green-500/15 bg-dark-secondary/80 p-5"><h4 className="text-primary font-bold mb-3">SharePoint &amp; Teams Permissions Review</h4><p className="text-neutral-light text-sm leading-relaxed">Review site ownership, sharing links and group permissions to identify sensitive content with excessive access.</p></li>
              <li className="rounded-xl border border-green-500/15 bg-dark-secondary/80 p-5"><h4 className="text-primary font-bold mb-3">Multi-Factor Authentication (MFA) &amp; Conditional Access</h4><p className="text-neutral-light text-sm leading-relaxed">Review authentication methods and Conditional Access policies, identify gaps, and plan changes with testing and rollback considerations.</p></li>
              <li className="rounded-xl border border-green-500/15 bg-dark-secondary/80 p-5"><h4 className="text-primary font-bold mb-3">Contractor &amp; Guest Access</h4><p className="text-neutral-light text-sm leading-relaxed">Plan role-based, time-limited access for contractors and joint-venture project teams, with documented onboarding and access removal procedures.</p></li>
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
                Transportation Technology Experience. Practical IT Support.
              </h2>
              <p className="text-neutral-light text-sm sm:text-base leading-relaxed">
                Founded by Keisha Ruffner, CivicSpan draws on her professional experience supporting public-sector transportation and engineering technology, including ProjectWise, application support and technical documentation.
              </p>
            </div>

            {/* Right column, differentiators */}
            <div className="p-10 sm:p-14 space-y-6">
              {[
                { icon: '⚡', title: 'Fast, Direct Communication', body: 'Discuss your technical issue, equipment requirements or project scope directly with CivicSpan.' },
                { icon: '🏛️', title: 'Engineering & Public-Sector Experience', body: 'Experience with Bentley workflows, project file access, workstation standards and public-sector technology requirements informs our recommendations.' },
                { icon: '📋', title: 'Documentation Included', body: 'Agree on the documents needed for your engagement, such as configuration notes, findings reports, asset records or administrator guides.' },
                { icon: '🛡️', title: 'SWaM-Certified Procurement Partner', body: 'Request multi-vendor quotations or discuss eligible subcontracting opportunities with a Virginia-certified woman-owned small business.' },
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
        <p className="text-primary font-bold text-xs sm:text-sm tracking-wider uppercase mb-2">Clients</p>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
          Who We Support
        </h2>
        <p className="text-neutral-muted text-sm sm:text-base max-w-3xl mx-auto leading-relaxed mb-12">
          We support engineering and public-sector project teams as well as small organizations needing Microsoft 365, hardware and IT administration.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 text-left">
          {[
            {
              icon: '⚙️',
              title: 'Engineering Environments',
              body: 'Infrastructure, transportation, and civil engineering firms running ProjectWise, Bentley, GIS, and CAD workflows.',
              href: '/who-we-support',
            },
            {
              icon: '🏛️',
              title: 'Government Agencies & Contractors',
              body: 'Prime contractors, state and local agencies, and vendors needing equipment quotes, engineering IT or subcontracted technical services.',
              href: '/who-we-support',
            },
            {
              icon: '🏪',
              title: 'Small Businesses',
              body: 'Startups, retail, and service businesses needing professional technology without an in-house IT team.',
              href: '/who-we-support',
            },
            {
              icon: '🤝',
              title: 'Nonprofits',
              body: 'Mission-driven organizations that need reliable, cost-conscious technology to serve their communities.',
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
            <p className="text-primary font-bold text-xs tracking-wider uppercase mb-2">Early Career</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">From the classroom to a career in technology</h2>
            <p className="text-neutral-light text-sm sm:text-base leading-relaxed">Students learn to troubleshoot engineering technology, test software and document their findings through supervised projects. Explore college internships, high school work-based learning, employer sponsorship and local career exploration.</p>
          </div>
          <Link href="/workforce-development" className="inline-flex shrink-0 items-center justify-center px-6 py-3 bg-primary hover:bg-primary-dark text-dark font-bold rounded-lg transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark">Explore Workforce Development <span aria-hidden="true" className="ml-1">→</span></Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 text-center border-t border-white/5 bg-gradient-to-t from-dark/60 to-transparent">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
          Have an IT Project, ProjectWise Issue or Equipment Request?
        </h2>
        <p className="text-neutral-light text-sm sm:text-base leading-relaxed mb-8 max-w-xl mx-auto">
          Tell us which systems you use, the issue or project requirements, and your timeline. We will review your needs and discuss the appropriate service or quote.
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
