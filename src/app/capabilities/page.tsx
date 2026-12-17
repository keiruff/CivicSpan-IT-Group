import { pageMetadata, siteUrl } from '@/lib/seo'
import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import Image from 'next/image'

export const metadata: Metadata = pageMetadata(
  'Government IT Procurement, Engineering Technology & SWaM Teaming | CivicSpan',
  'Virginia SWaM #845315 subcontracting for government primes: hardware procurement, Bentley ProjectWise, engineering software deployment, Microsoft 365, cloud and IT documentation in VA, MD and PA.',
  '/capabilities',
)

const procurementQuestions = [
  {
    question: 'Can CivicSpan support government hardware procurement as a subcontractor?',
    answer: 'Yes. CivicSpan works with prime contractors and public-sector teams on equipment requirements, multi-vendor sourcing, quote coordination, delivery planning, and documentation. Each opportunity is reviewed for fit, availability, and contract requirements.',
  },
  {
    question: 'Is CivicSpan a Virginia SWaM-certified technology vendor?',
    answer: 'CivicSpan IT Group lists Virginia SWaM certification #845315 as a woman-owned small business and micro-business. Confirm any solicitation-specific eligibility or subcontracting credit with the contracting agency or prime.',
  },
  {
    question: 'What hardware can CivicSpan source for infrastructure projects?',
    answer: 'CivicSpan can review requirements for business laptops, engineering and CADD workstations, network equipment, printers and scanners, peripherals, and related licensing through its listed partner and distribution channels. Product availability is confirmed for each quote.',
  },
  {
    question: 'Where does CivicSpan support public-sector technology procurement?',
    answer: 'CivicSpan is based in Fredericksburg, Virginia, and considers opportunities across Virginia, Maryland, and Pennsylvania. Delivery and deployment arrangements depend on the project scope.',
  },
]

const procurementSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/capabilities#procurement-service`,
  name: 'Government hardware procurement subcontracting and multi-vendor IT sourcing',
  description: 'Virginia SWaM-certified procurement teaming for government primes and infrastructure projects, including business endpoints, engineering workstations, networking, imaging, and distribution coordination.',
  serviceType: 'Public-sector hardware procurement and subcontracting',
  provider: { '@id': `${siteUrl}/#organization` },
  areaServed: [
    { '@type': 'State', name: 'Virginia' },
    { '@type': 'State', name: 'Maryland' },
    { '@type': 'State', name: 'Pennsylvania' },
  ],
  url: `${siteUrl}/capabilities`,
}

const procurementPartners = [
  {
    icon: '🖥️',
    title: 'Dell Technologies Partner',
    body: 'Endpoint procurement, deployment, and lifecycle management for laptops, workstations, and infrastructure hardware sized for engineering workflows.',
  },
  {
    icon: '🖨️',
    title: 'Epson Authorized Partner',
    body: 'Print, scan, and imaging hardware procurement and support, including production-grade equipment for engineering and design environments.',
  },
  {
    icon: '🌐',
    title: 'Cisco Partner',
    body: 'Networking and infrastructure hardware for secure office deployments, segmented networks, and reliable connectivity across demanding environments.',
  },
  {
    icon: '📦',
    title: 'TD SYNNEX Authorized Reseller',
    body: 'Broad-line distribution access across thousands of manufacturers so clients can source more technology through one accountable vendor of record.',
  },
]

const shopifyUrl = 'https://shop.civicspanitgroup.com/collections/bulk-hardware-licensing'

const partnerLogoChips = ['TD SYNNEX']

const naics = [
  { code: '541512', label: 'Computer Systems Design Services' },
  { code: '541513', label: 'Computer Facilities Management Services' },
  { code: '541511', label: 'Custom computer programming services' },
  { code: '541519', label: 'Other computer related services' },
  { code: '423430', label: 'Computer and peripheral equipment merchant wholesalers' },
  { code: '518210', label: 'Data processing, hosting, and related services' },
  { code: '611420', label: 'Computer training' },
]

export default function CapabilitiesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(procurementSchema) }} />
      <Hero
        title="Government IT Procurement, Engineering Technology & SWaM Teaming"
        description="Virginia SWaM-certified technology procurement, engineering IT and infrastructure support for prime contractors, public agencies and infrastructure projects."
      />

      <main className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(90deg,rgba(34,197,94,0.05)_1px,transparent_1px),linear-gradient(rgba(34,197,94,0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

        <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <p className="text-primary uppercase tracking-[0.16em] text-sm font-extrabold mb-5">
                Capabilities Statement
              </p>

              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-8">
                A technology subcontractor for infrastructure projects.
              </h2>

              <p className="text-blue-100 text-lg leading-8 max-w-3xl">
                CivicSpan IT Group considers subcontracting opportunities in hardware procurement, Bentley ProjectWise administration, Microsoft 365, engineering software deployment, cloud planning and technical documentation. Send your statement of work or bill of materials, schedule and technical requirements for a scoped response.
              </p>

              <strong className="inline-flex mt-7 rounded-full border-2 border-primary bg-primary/15 px-6 py-3 text-primary text-lg shadow-lg">
                Virginia SWaM #845315 · Woman-Owned Small / Micro-Business
              </strong>

              <div className="mt-8 rounded-2xl border border-primary/25 bg-primary/10 p-5">
                <p className="text-primary uppercase tracking-[0.16em] text-xs font-extrabold mb-2">
                  Hardware Procurement
                </p>
                <p className="text-blue-100 leading-7 mb-4">
                  Request equipment quantities, specifications, warranties, delivery and any deployment services in one itemized quote. Pricing, availability and scope are confirmed for each opportunity.
                </p>
                <a
                  href={shopifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex text-primary hover:text-white font-bold text-sm transition-colors"
                >
                  Open the Bulk Hardware &amp; Licensing Collection →
                </a>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-10">
                <a href="/hardware-quote" className="btn">
                  Request a Procurement Quote
                </a>

                <a
                  href="/civicspan-it-group-capabilities-statement.pdf"
                  download
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-primary/40 bg-primary/10 text-primary font-bold hover:bg-primary hover:text-slate-950 transition-all duration-300"
                >
                  Download Capabilities Statement
                </a>

                <a
                  href="#core-capabilities"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-slate-400/30 bg-slate-900/60 text-slate-200 font-bold hover:text-primary hover:border-primary transition-all duration-300"
                >
                  Explore Capabilities
                </a>
              </div>
            </div>

            <aside className="min-h-[520px] p-6 rounded-[28px] border border-green-500/25 bg-gradient-to-br from-slate-900/95 to-slate-950/80 shadow-2xl backdrop-blur">
              <div className="flex gap-2 mb-8">
                <span className="w-3 h-3 rounded-full bg-primary shadow-[0_0_20px_rgba(34,197,94,0.7)]" />
                <span className="w-3 h-3 rounded-full bg-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.6)]" />
                <span className="w-3 h-3 rounded-full bg-slate-200" />
              </div>

              <div className="relative min-h-[290px] rounded-3xl overflow-hidden grid place-items-center bg-[radial-gradient(circle,rgba(34,197,94,0.20),transparent_24%),repeating-radial-gradient(circle,rgba(56,189,248,0.18)_0_1px,transparent_1px_46px)]">
                <div className="absolute w-[220px] h-[220px] rounded-full border border-green-500/30" />
                <div className="absolute w-[310px] h-[310px] rounded-full border border-sky-400/20" />

                <div className="relative z-10 w-36 h-24 rounded-3xl bg-gradient-to-br from-primary to-cyan-300 text-slate-950 grid place-items-center text-center text-xl font-black shadow-[0_0_60px_rgba(34,197,94,0.55)]">
                  SWaM #845315
                </div>

                <div className="absolute top-11 left-11 z-10 px-3 py-2 rounded-full bg-slate-950/85 border border-slate-400/25 text-slate-200 text-xs font-extrabold">
                  Dell
                </div>

                <div className="absolute top-24 right-11 z-10 px-3 py-2 rounded-full bg-slate-950/85 border border-slate-400/25 text-slate-200 text-xs font-extrabold">
                  Cisco
                </div>

                <div className="absolute bottom-11 left-1/2 -translate-x-1/2 z-10 px-3 py-2 rounded-full bg-slate-950/85 border border-slate-400/25 text-slate-200 text-xs font-extrabold">
                  Epson
                </div>
              </div>

              <div className="grid gap-3 mt-6">
                {[
                  ['One contact', 'Coordinate multi-vendor sourcing and quote details'],
                  ['Certified', 'Virginia SWaM woman-owned small business'],
                  ['Technical services', 'ProjectWise, Microsoft 365 and deployment'],
                ].map(([title, text]) => (
                  <div
                    key={title}
                    className="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-2 sm:gap-4 items-center p-4 rounded-2xl border border-slate-400/15 bg-slate-900/70"
                  >
                    <strong className="text-white">{title}</strong>
                    <span className="text-slate-400 text-sm">{text}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>

          <section className="mb-24" aria-label="Procurement outcomes">
            <p className="text-primary uppercase tracking-widest text-sm font-extrabold mb-4">Why primes work with CivicSpan</p>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-9">Less reseller coordination. Clearer procurement handoffs.</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                ['One procurement contact', 'Coordinate multi-vendor requirements, quantities, lead times, and quote details through CivicSpan.'],
                ['Certified teaming', 'Virginia SWaM-certified, woman-owned small business for eligible supplier-diversity and subcontracting plans.'],
                ['Engineering requirements', 'Match equipment specifications to ProjectWise, CADD and GIS application needs.'],
                ['Documented handoff', 'Align equipment, licensing, deployment needs, and asset documentation with the prime’s delivery plan.'],
              ].map(([title, description]) => <article key={title} className="rounded-2xl border border-primary/25 bg-slate-900 p-6"><h3 className="text-xl font-bold text-white mb-3">{title}</h3><p className="text-slate-300 leading-7">{description}</p></article>)}
            </div>
          </section>

          <section className="mb-24" aria-labelledby="procurement-projects-heading">
            <p className="text-primary uppercase tracking-widest text-sm font-extrabold mb-4">Public-sector purchasing scenarios</p>
            <h2 id="procurement-projects-heading" className="text-4xl sm:text-5xl font-extrabold text-white mb-6">Government IT equipment sourcing for real project needs.</h2>
            <p className="text-blue-100 text-lg leading-8 max-w-4xl mb-8">CivicSpan supports prime contractor bids and agency purchasing teams seeking a responsive, certified small-business subcontractor. We help scope the equipment request and coordinate a quote; the prime or agency determines the applicable purchasing route.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                ['State and local government IT refresh', 'Business laptops, monitors, peripherals, warranty requirements, and endpoint deployment planning for Virginia agencies and municipalities.'],
                ['Engineering and transportation technology', 'CADD and GIS workstations, production imaging, and equipment specifications for transportation and infrastructure teams.'],
                ['Public-sector network hardware', 'Cisco routing and switching requirements, network equipment sourcing, and documented delivery handoffs.'],
                ['Education and utility purchasing', 'Multi-vendor technology requirements for public institutions, utilities, and authorities, subject to each buyer’s procurement rules.'],
                ['Prime contractor supplier-diversity teaming', 'Virginia SWaM-certified woman-owned small-business participation on eligible hardware and IT equipment subcontracts.'],
                ['Regional project support', 'Virginia-based procurement coordination for opportunities in Virginia, Maryland, and Pennsylvania.'],
              ].map(([title, description]) => <article key={title} className="rounded-2xl border border-slate-400/20 bg-slate-900/80 p-6"><h3 className="text-xl font-bold text-white mb-3">{title}</h3><p className="text-slate-300 leading-7">{description}</p></article>)}
            </div>
            <p className="text-slate-300 mt-7">Have a bill of materials? <a href="/hardware-quote" className="font-bold text-primary underline">Request a government hardware procurement quote</a> with quantities, delivery location, and timeline.</p>
          </section>

          <section id="authorized-partners" className="mb-28">
            <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 mb-10">
              <div>
                <p className="text-primary uppercase tracking-[0.16em] text-sm font-extrabold mb-5">
                  Authorized Procurement
                </p>
                <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
                  Multi-vendor procurement, one accountable point of contact.
                </h2>
              </div>
              <div>
                <p className="text-blue-100 text-lg leading-8 mb-5">
                  CivicSpan coordinates compute, networking, imaging, and distribution requirements
                  through one subcontracting contact. Quotes, availability, and authorization scope
                  are confirmed for each opportunity.
                </p>
                <a href="/partners" className="inline-flex text-primary hover:text-white font-bold text-sm transition-colors">
                  View vendor partnerships and procurement authorization →
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
              {procurementPartners.map((partner) => (
                <article
                  key={partner.title}
                  className="rounded-2xl border border-green-500/15 bg-dark-secondary/70 p-7 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl flex-shrink-0">{partner.icon}</span>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-3">{partner.title}</h3>
                      <p className="text-neutral-muted leading-relaxed">{partner.body}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="rounded-2xl border border-primary/20 bg-slate-950/50 p-6 sm:p-7">
              <p className="text-primary uppercase tracking-[0.16em] text-xs font-extrabold mb-5">
                Authorized OEM Partners
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
                <div className="flex min-h-32 items-center justify-center rounded-2xl border-4 border-primary/60 bg-white p-5 shadow-xl">
                  <Image
                    src="/dell-technologies-authorized-partner.svg"
                    alt="Dell Technologies Authorized Partner badge"
                    width={260}
                    height={76}
                    className="max-h-16 w-full max-w-[230px] object-contain"
                  />
                </div>

                <div className="flex min-h-32 items-center justify-center rounded-2xl border-4 border-primary/60 bg-white p-5 shadow-xl">
                  <Image
                    src="/cisco-partner-logo.svg"
                    alt="Cisco Partner logo"
                    width={260}
                    height={260}
                    className="max-h-20 w-full max-w-[130px] object-contain"
                  />
                </div>

                <div className="flex min-h-32 items-center justify-center rounded-2xl border-4 border-primary/60 bg-white p-5 shadow-xl">
                  <Image src="/epson-logo.svg" alt="Epson logo" width={260} height={90} className="max-h-20 w-full object-contain" />
                </div>

                {partnerLogoChips.map((partner) => (
                  <div
                    key={partner}
                    className="flex min-h-32 items-center justify-center rounded-2xl border-4 border-primary/60 bg-white px-6 py-5 text-slate-950 shadow-xl"
                  >
                    <span className="text-lg font-black tracking-tight">{partner}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="core-capabilities" className="mb-24">
            <p className="text-primary uppercase tracking-widest text-sm font-extrabold mb-4">Engineering IT Services</p>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">Engineering IT &amp; Infrastructure Subcontracting</h2>
            <p className="text-blue-100 text-lg leading-8 max-w-3xl mb-9">Beyond sourcing equipment, CivicSpan offers scoped technical services for engineering project teams and the IT systems they depend on.</p>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                ['Hardware procurement & distribution', 'Business endpoints, CADD workstations, network equipment, print and scan devices, peripherals, and associated licensing.'],
                ['Modern workplace & endpoint deployment', 'Endpoint configuration, Microsoft 365 migrations, identity baselines, and user-ready documentation.'],
                ['Engineering technology operations', 'Bentley ProjectWise permissions and workspace support, OpenRoads Designer, production CADD workstations, and GIS workflows.'],
                ['Knowledge management & compliance', 'IT SOPs, technical runbooks, CMDB planning, and security documentation.'],
              ].map(([title, description]) => <article key={title} className="rounded-2xl border border-slate-400/20 bg-slate-900 p-7"><h3 className="text-xl font-bold text-white mb-3">{title}</h3><p className="text-slate-300 leading-7">{description}</p></article>)}
            </div>
          </section>

          <section className="mb-24 rounded-3xl border border-primary/30 bg-slate-900 p-8 sm:p-10">
            <p className="text-primary uppercase tracking-widest text-sm font-extrabold mb-4">Corporate data & small business certifications</p>
            <h2 className="text-4xl font-extrabold text-white mb-8">Ready for your teaming file.</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                ['Virginia SWaM', '#845315 · Certified Woman-Owned Small Business / Micro-Business'],
                ['eVA', 'Registered vendor · Supplier code SUP356399'],
                ['SAM.gov', 'Registered · CAGE 20NK8'],
                ['Unique Entity ID', 'PMVWGHNEZYK4'],
                ['Legal entity', 'CivicSpan Technologies LLC dba CivicSpan IT Group'],
                ['Location', 'Fredericksburg, Virginia'],
              ].map(([label, value]) => <div key={label} className="rounded-xl border border-white/15 bg-slate-950/70 p-5"><h3 className="text-primary font-bold mb-2">{label}</h3><strong className="text-white leading-7">{value}</strong></div>)}
            </div>
            <p className="text-slate-400 text-sm mt-7">Confirm solicitation-specific eligibility and supplier-diversity participation treatment with the contracting agency.</p>
          </section>

          <section className="rounded-3xl border border-slate-400/15 bg-slate-900/80 p-8 sm:p-10 shadow-xl backdrop-blur mb-28">
            <div className="mb-8">
              <p className="text-primary uppercase tracking-[0.16em] text-sm font-extrabold mb-5">
                Federal Alignment
              </p>
              <h2 className="text-4xl font-extrabold text-white">NAICS Codes</h2>
              <p className="text-slate-300 leading-7 mt-4 max-w-4xl">
                CivicSpan’s procurement and supporting IT work aligns with these listed categories; confirm the applicable code for each solicitation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {naics.map((item) => (
                <div
                  key={item.code}
                  className="rounded-2xl border border-slate-200/15 bg-slate-950/50 px-4 py-4"
                >
                  <span className="block text-primary text-xl font-bold tracking-wide mb-2">
                    {item.code}
                  </span>
                  <span className="block text-slate-300 text-sm leading-6">{item.label}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-24" aria-labelledby="procurement-faq-heading">
            <p className="text-primary uppercase tracking-widest text-sm font-extrabold mb-4">Procurement questions</p>
            <h2 id="procurement-faq-heading" className="text-4xl sm:text-5xl font-extrabold text-white mb-8">Working with CivicSpan on a hardware bid</h2>
            <div className="grid md:grid-cols-2 gap-5">
              {procurementQuestions.map(({ question, answer }) => <article key={question} className="rounded-2xl border border-slate-400/20 bg-slate-900/80 p-7"><h3 className="text-xl font-bold text-white mb-3">{question}</h3><p className="text-slate-300 leading-7">{answer}</p></article>)}
            </div>
          </section>

          <section className="text-center rounded-[28px] border border-slate-400/15 bg-[radial-gradient(circle_at_50%_0%,rgba(34,197,94,0.22),transparent_36%),rgba(15,23,42,0.82)] p-10 sm:p-14 shadow-xl backdrop-blur">
            <p className="text-primary uppercase tracking-[0.16em] text-sm font-extrabold mb-5">
              Ready When You Are
            </p>

            <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Discuss IT Procurement or a Technology Subcontract
            </h2>

            <p className="max-w-2xl mx-auto mt-6 text-slate-300 text-lg leading-8">
              Send your statement of work, equipment list, required deliverables, delivery location, schedule and supplier-diversity requirements. We will review the project scope and coordinate a proposal or itemized quote.
            </p>

            <a href="/contact" className="btn mt-8">
              Discuss a Subcontracting Opportunity
            </a>
          </section>
        </section>
      </main>
    </>
  )
}
