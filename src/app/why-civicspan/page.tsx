import { pageMetadata } from '@/lib/seo'
import { Metadata } from 'next'
import Link from 'next/link'
import Hero from '@/components/Hero'
import FounderYearReview from '@/components/FounderYearReview'

export const metadata: Metadata = pageMetadata("Why CivicSpan IT Group | Documented IT Operations Support", "See how CivicSpan IT Group delivers documented IT operations support for ProjectWise, Microsoft 365, Dell procurement, and infrastructure teams that need accountable help.", "/why-civicspan")

const principles = [
  {
    title: 'Build for operations, not novelty',
    body: 'Technology choices should make work easier to support, document, secure, and repeat. The best system is the one people can actually operate after the project is finished.',
  },
  {
    title: 'Modernize without losing control',
    body: 'Cloud, Microsoft 365, Windows 11, Azure, and endpoint changes should reduce risk and confusion, not create another pile of unmanaged tools.',
  },
  {
    title: 'Document what keeps the business running',
    body: 'SOPs, runbooks, onboarding notes, asset records, and recovery documentation turn individual knowledge into organizational capability.',
  },
]

const capabilities = [
  'Infrastructure operations',
  'Endpoint deployment',
  'Dell procurement',
  'Microsoft 365 and cloud support',
  'Infrastructure modernization',
  'Engineering technology',
  'ProjectWise, Bentley, CAD, and GIS support',
  'Managed infrastructure and lifecycle planning',
  'Security, identity, governance, and risk reduction',
  'SOPs, runbooks, CMDB planning, onboarding, and disaster recovery documentation',
]

export default function WhyCivicSpanPage() {
  return (
    <>
      <Hero
        title="Why CivicSpan IT Group"
        description="Transportation technology experience, engineering IT support and documented technical services."
      />

      <main className="max-w-7xl mx-auto px-6 py-20 space-y-20">
        <section className="rounded-[32px] border border-green-500/15 bg-dark-secondary/80 p-8 sm:p-12">
          <p className="text-primary uppercase tracking-[0.16em] text-xs sm:text-sm font-extrabold mb-5">
            About the Founder
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-6">
            Founded by Keisha Ruffner, a transportation technology specialist.
          </h2>
          <p className="text-neutral-light text-sm sm:text-lg leading-relaxed max-w-3xl">
            Her professional background includes public-sector engineering technology, Bentley ProjectWise, enterprise application support, software deployment, technical documentation and business operations. CivicSpan was established to bring that experience to engineering firms, contractors, agencies and businesses.
          </p>
        </section>

        <FounderYearReview />

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {principles.map((principle) => (
            <article key={principle.title} className="rounded-2xl border border-green-500/15 bg-dark-secondary/70 p-7 h-full">
              <h2 className="text-xl font-bold text-primary mb-3">{principle.title}</h2>
              <p className="text-neutral-light text-sm leading-6">{principle.body}</p>
            </article>
          ))}
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 items-start">
          <div>
            <p className="text-primary uppercase tracking-[0.16em] text-xs sm:text-sm font-extrabold mb-4">
              Technical Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              From ProjectWise support to equipment deployment.
            </h2>
            <p className="text-neutral-light text-sm sm:text-base leading-relaxed">
              Review our technical services, including configuration troubleshooting, cloud and device administration, equipment sourcing, automation and technical documentation.
            </p>
          </div>

          <div className="rounded-2xl border border-green-500/15 bg-dark-secondary/80 p-7">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {capabilities.map((item) => (
                <li key={item} className="flex items-start gap-3 text-neutral-muted text-sm">
                  <span className="text-primary font-bold mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="text-center rounded-[28px] border border-slate-400/15 bg-[radial-gradient(circle_at_50%_0%,rgba(34,197,94,0.15),transparent_40%),rgba(15,23,42,0.85)] p-10 sm:p-14 shadow-xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Discuss Your Technology Requirements
          </h2>
          <p className="max-w-2xl mx-auto mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            Send your application, equipment list, current issue or statement of work to discuss the appropriate scope.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/solutions" className="px-8 py-3 bg-primary hover:bg-primary-dark text-dark font-bold rounded-lg transition-all duration-300">
              View Service Packages
            </Link>
            <Link href="/contact" className="px-8 py-3 border border-primary/40 text-primary hover:bg-primary/10 font-bold rounded-lg transition-all duration-300">
              Discuss Your Needs
            </Link>
          </div>
        </section>
      </main>
    </>
  )
}
