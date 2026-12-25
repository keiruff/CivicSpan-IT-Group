import type { Metadata } from 'next'
import Link from 'next/link'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata(
  'Technology Workforce Development & Student Programs | CivicSpan IT Group',
  'Explore supervised technology internships, proposed high school work-based learning, employer sponsorship and community career exploration in Fredericksburg, Virginia.',
  '/workforce-development'
)

const primary = 'inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3.5 font-bold text-dark transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark'
const secondary = 'inline-flex items-center justify-center rounded-lg border border-primary/50 px-6 py-3.5 font-bold text-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
const card = 'rounded-2xl border border-green-500/20 bg-dark-secondary/80 p-6 sm:p-8'
const heading = 'text-3xl font-extrabold text-white sm:text-4xl'
const paragraph = 'mt-4 text-base leading-8 text-neutral-light'
const link = 'font-bold text-primary hover:underline'
const email = (subject: string) => 'mailto:info@civicspanitgroup.com?subject=' + encodeURIComponent(subject)

export default function WorkforceDevelopmentPage() {
  return (
    <>
      <section className="relative overflow-hidden px-6 py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_80%_at_90%_0%,rgba(34,197,94,0.13),transparent)]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-wider text-primary">Technology Workforce Development</p>
            <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">Where future technology professionals learn to solve problems.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-light">CivicSpan connects the classroom to the technology behind engineering and public infrastructure. Students investigate system failures, test software, document their findings and learn to explain technical decisions to the people who depend on those systems.</p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-light">Our remote learning model is designed around supervised projects, fabricated data and feedback from an experienced technology professional — not access to client systems.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/internships" className={primary}>Explore college internships</Link>
              <a href="#sponsorship" className={secondary}>Sponsor a student</a>
            </div>
          </div>
          <div className={card}>
            <h2 className="text-lg font-bold text-white">One program, several ways to participate</h2>
            <ul className="mt-5 divide-y divide-green-500/15">
              {[
                ['College students', 'Academic-credit internships and supervised software projects', '/internships'],
                ['High schools', 'Proposed remote technology work-based learning', '#high-school'],
                ['Employers & workforce organizations', 'Student wage sponsorship, mentoring and learning projects', '#sponsorship'],
                ['Educators & community organizations', 'Career exploration, school coordination and events', '#community'],
              ].map(([title, description, href]) => (
                <li key={title}>
                  <Link href={href} className="group flex items-center justify-between gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <span><span className="block font-bold text-primary group-hover:underline">{title}</span><span className="mt-1 block text-sm leading-6 text-neutral-light">{description}</span></span>
                    <span className="text-primary" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-dark-secondary/30 px-6 py-14">
        <div className="mx-auto max-w-7xl">
          <h2 className={heading}>College internships</h2>
          <p className={paragraph + ' max-w-3xl'}>Students in computer science, IT, cybersecurity, business analysis and marketing practice the tools and habits of technical teams: writing requirements, using version control, testing changes, documenting results and presenting what they learned.</p>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            <article className={card}>
              <p className="text-sm font-semibold text-neutral-light">Applications closed · General Spring 2027 cohort</p>
              <h3 className="mt-3 text-2xl font-bold text-white">January 11 – April 23, 2027</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-light">120 planned academic learning hours, approximately eight hours a week, remote and unpaid. Three tracks cover IT and cloud, business analysis and operations, and marketing and communications.</p>
              <Link href="/internships#spring-cohort" className={link + ' mt-5 inline-block'}>See learning tracks and cohort details →</Link>
            </article>
            <article className={card}>
              <p className="text-sm font-semibold text-primary">Separate posting · Bellevue College</p>
              <h3 className="mt-3 text-2xl font-bold text-white">Computer Science Internship</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-light">Spring Quarter 2027 · 120 hours over 10 weeks · remote, unpaid, academic credit required. Apply by March 1, 2027 at 5 p.m. Pacific.</p>
              <Link href="/internships#bellevue-cs" className={link + ' mt-5 inline-block'}>Read the posting and application instructions →</Link>
            </article>
          </div>
          <article className={card + ' mt-5'}>
            <h3 className="text-xl font-bold text-white">Student Innovators: accessibility design challenge</h3>
            <p className="mt-3 text-sm leading-7 text-neutral-light">A proposed supervised learning activity uses fictional documents and a sandbox website. Students identify accessibility barriers, improve headings, link text, alternative text and keyboard navigation, then explain and test their changes. The optional project can lead to an approved portfolio artifact or GitHub demo, subject to school approval and mentor review. No production systems, client content or compliance certification.</p>
          </article>
          <p className="mt-5 text-sm leading-6 text-neutral-light">Future college student groups are being explored. Dates, eligibility and available placements will be announced when confirmed.</p>
        </div>
      </section>

      <section id="high-school" className="scroll-mt-32 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-primary">Proposed school-coordinated program</p>
              <h2 className={'mt-3 ' + heading}>High school students can be technology detectives.</h2>
              <p className={paragraph}>Students do not need to know how to code to begin thinking like IT professionals. In a proposed 90-hour work-based learning placement, they can investigate simulated technology problems, identify what changed, explain the cause and write a guide someone else could follow.</p>
              <p className={paragraph}>CivicSpan is discussing this model with work-based learning educators in the Fredericksburg region. Placements would be scheduled around school requirements and student availability, subject to school approval and signed training agreements.</p>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-neutral-light">
                <li>• Supervised remote activities using fictional data and sample files only.</li>
                <li>• Weekly group meetings and individual feedback every other week.</li>
                <li>• Documented learning objectives, hours, progress and a final performance evaluation.</li>
                <li>• Training agreement coordinated with the school, student, parent or guardian and CivicSpan before participation.</li>
              </ul>
              <a href={email('High school work-based learning inquiry')} className={primary + ' mt-7'}>Discuss a school placement</a>
              <p className="mt-3 text-sm leading-6 text-neutral-light">For school coordinators and educators. This is a proposed format, not an open student application.</p>
            </div>
            <figure className="overflow-hidden rounded-2xl border border-green-500/25 bg-dark-secondary/80">
              <div className="border-b border-green-500/15 p-6">
                <figcaption className="text-xl font-bold text-white">Example challenge: What changed?</figcaption>
                <p className="mt-2 text-sm leading-6 text-neutral-light">Compare two fictional reports from an engineering workspace.</p>
              </div>
              <div className="grid gap-3 p-5 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-dark p-4">
                  <p className="text-sm font-bold text-neutral-light">Yesterday</p>
                  <dl className="mt-4 space-y-3 font-mono text-xs leading-5 sm:text-sm">
                    <div><dt className="text-neutral-light">Project folder</dt><dd className="text-primary">Found</dd></div>
                    <div><dt className="text-neutral-light">Settings file</dt><dd className="text-primary">Found</dd></div>
                    <div><dt className="text-neutral-light">Reference folder</dt><dd className="text-primary">Found</dd></div>
                  </dl>
                </div>
                <div className="rounded-xl border border-white/10 bg-dark p-4">
                  <p className="text-sm font-bold text-neutral-light">Today</p>
                  <dl className="mt-4 space-y-3 font-mono text-xs leading-5 sm:text-sm">
                    <div><dt className="text-neutral-light">Project folder</dt><dd className="text-primary">Found</dd></div>
                    <div><dt className="text-neutral-light">Settings file</dt><dd className="text-primary">Found</dd></div>
                    <div><dt className="text-neutral-light">Reference folder</dt><dd className="font-bold text-amber-300">Missing</dd></div>
                  </dl>
                </div>
              </div>
              <div className="border-t border-green-500/15 p-6">
                <h3 className="font-bold text-white">The student&apos;s assignment</h3>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-neutral-light">
                  <li>Find the difference between the reports.</li>
                  <li>Explain why a missing folder could prevent an engineer from finding a reference file.</li>
                  <li>Write a short troubleshooting guide for a team member.</li>
                </ol>
              </div>
            </figure>
          </div>
        </div>
      </section>

      <section id="sponsorship" className="scroll-mt-32 border-y border-white/5 bg-dark-secondary/30 px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <p className="text-sm font-semibold text-primary">For employers, staffing firms & workforce organizations</p>
            <h2 className={'mt-3 ' + heading}>Sponsor an emerging technology professional.</h2>
            <p className={paragraph}>Help a student build technical experience without having to choose between education and earning income. CivicSpan is seeking employer and workforce funding for additional eligible students to participate in supervised, remote technology learning projects.</p>
            <h3 className="mt-7 text-lg font-bold text-white">Three ways to contribute</h3>
            <ul className="mt-3 space-y-3 text-sm leading-7 text-neutral-light">
              <li><strong className="text-white">Fund a placement:</strong> Provide wages for an eligible student through an agreed sponsor-managed arrangement.</li>
              <li><strong className="text-white">Share professional expertise:</strong> Discuss technical careers, review a sample project or explain how your organization uses technology.</li>
              <li><strong className="text-white">Propose a learning challenge:</strong> Help define a fictional problem that teaches a skill your industry needs.</li>
            </ul>
            <a href={email('Sponsor an emerging technology professional')} className={primary + ' mt-7'}>Discuss student sponsorship</a>
          </div>
          <aside className="rounded-2xl border border-primary/35 bg-dark p-7 sm:p-9">
            <p className="text-sm font-semibold text-primary">Proposed wage sponsorship · One student</p>
            <p className="mt-3 text-5xl font-extrabold text-white">$2,160</p>
            <p className="mt-2 text-neutral-light">$18 per hour × 120 hours</p>
            <dl className="mt-6 space-y-4 border-t border-green-500/20 pt-5 text-sm leading-6 text-neutral-light">
              <div><dt className="font-bold text-white">Learning format</dt><dd>Remote, supervised projects and regular feedback.</dd></div>
              <div><dt className="font-bold text-white">Expected student work</dt><dd>Documented assignments, practice with technical tools, test results or reports and a final reflection.</dd></div>
              <div><dt className="font-bold text-white">Funding status</dt><dd>Sponsors are being sought. Funding and placements have not been secured.</dd></div>
            </dl>
            <p className="mt-5 text-xs leading-6 text-neutral-light">Illustrative gross wages only, not a donation request, invoice or total program cost. Sponsor eligibility, payroll responsibility, timing and other arrangements must be agreed before placement.</p>
          </aside>
        </div>
      </section>

      <section id="micro-internships" className="scroll-mt-32 px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className={heading}>Short projects. Focused learning.</h2>
          <p className={paragraph + ' max-w-3xl'}>Through Parker Dewey micro-internships, CivicSpan has hosted short learning projects that introduce students to the business side of technology. Examples include:</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <article className={card}>
              <h3 className="text-xl font-bold text-white">Technology marketing research</h3>
              <p className={paragraph + ' text-sm'}>Research audiences and customer needs, develop buyer personas and recommend ways to communicate technology services clearly.</p>
            </article>
            <article className={card}>
              <h3 className="text-xl font-bold text-white">Government IT procurement research</h3>
              <p className={paragraph + ' text-sm'}>Locate public opportunities in technology support and infrastructure, document sources, compare requirements and summarize priority leads.</p>
            </article>
          </div>
          <p className="mt-5 text-sm text-neutral-light">These are examples of projects offered through micro-internships, not current job openings.</p>
        </div>
      </section>

      <section id="community" className="scroll-mt-32 border-y border-white/5 bg-dark-secondary/30 px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className={heading}>Career exploration in our community</h2>
          <p className={paragraph + ' max-w-3xl'}>From college career fairs to conversations with school educators, CivicSpan is creating opportunities for students to discover how software, cloud computing and IT support connect to everyday engineering work.</p>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            <article className={card}>
              <time dateTime="2027-02-03" className="text-sm font-bold text-primary">February 3, 2027 · Registered exhibitor</time>
              <h3 className="mt-3 text-xl font-bold text-white">6th Annual Intern Expo</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-light">Fredericksburg Regional Chamber of Commerce · 9 a.m.–1 p.m. · Fredericksburg Convention Center. Meet CivicSpan to learn about our technology learning projects and future internship opportunities.</p>
            </article>
            <article className={card}>
              <p className="text-sm font-bold text-primary">March 2027 · Invited; arrangements pending</p>
              <h3 className="mt-3 text-xl font-bold text-white">HERizon Summit</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-light">CivicSpan has been invited to support Spotsylvania County Public Schools&apos; career exploration event for seventh-grade girls. A proposed Tech Detective activity would introduce students to troubleshooting through a hands-on example.</p>
            </article>
          </div>
          <p className="mt-5 text-sm leading-6 text-neutral-light">Participation in an event or a conversation with an educator does not imply a formal institutional partnership.</p>
        </div>
      </section>

      <section id="academic-partnerships" className="scroll-mt-32 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className={heading}>Work with CivicSpan as an educator or workforce partner</h2>
          <p className={paragraph + ' max-w-3xl'}>We welcome conversations with academic internship coordinators, career and technical education staff, career services, workforce boards and employers. Together we can determine whether a proposed project fits the student&apos;s curriculum, learning goals and institutional requirements before making any placement commitments.</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <article className={card}>
              <h3 className="text-xl font-bold text-white">School and college coordination</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-light">Discuss required hours, academic credit, supervision, scheduling, training agreements and evaluation. CivicSpan can describe proposed learning objectives and project milestones for your review.</p>
              <Link href="/internships#academic-credit" className={link + ' mt-4 inline-block'}>Read the academic credit FAQ →</Link>
            </article>
            <article className={card}>
              <h3 className="text-xl font-bold text-white">Explore the technology behind the program</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-light">Workspace Doctor introduces students to diagnostic checks for simulated engineering workspaces. Explore CivicSpan&apos;s software tools to see how engineering IT problems connect to educational projects.</p>
              <Link href="/tools-and-utilities" className={link + ' mt-4 inline-block'}>View software tools and utilities →</Link>
            </article>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={email('Academic or workforce partnership inquiry')} className={primary}>Start a partnership conversation</a>
            <Link href="/contact" className={secondary}>Contact CivicSpan</Link>
          </div>
        </div>
      </section>
    </>
  )
}
