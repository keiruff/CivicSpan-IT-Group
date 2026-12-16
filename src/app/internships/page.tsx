import { pageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = pageMetadata("Remote Computer Science Internship | CivicSpan IT Group", "Bellevue College Spring 2027: build and test a PowerShell diagnostic tool remotely. Unpaid, 12 hours per week for academic credit. Apply by March 1.", "/internships")

const supportAreas = [
  'Information Technology',
  'Cloud Computing',
  'Cybersecurity',
  'Software & Web Development',
  'Business Analysis',
  'Data & Reporting',
  'Technical Documentation',
  'Workflow & Process Improvement',
  'Government Technology',
  'IT Support & Operations',
  'Marketing & Business Operations',
  'Research & Emerging Technology',
]

const expectations = [
  'Real-world project assignments',
  'Defined objectives and deliverables',
  'Direct feedback and mentorship',
  'Professional documentation and project experience',
  'Exposure to technology operations and government contracting',
  'Opportunities to produce portfolio-ready work',
  'Independent work with structured guidance',
  'Remote collaboration where appropriate',
]

const candidateQualities = [
  'Current college or university students',
  'Technology, cybersecurity, computer science, information systems, analytics, business, marketing, or related fields',
  'Strong written and verbal communication',
  'Ability to manage assignments and meet deadlines',
  'Professionalism and reliability',
  'Willingness to research and solve unfamiliar problems',
  'Ability to work independently and ask questions when needed',
  'Relevant coursework, projects, certifications, employment, volunteer work, or personal projects may all demonstrate potential',
]

const selectionSteps = [
  ['Apply', 'Follow the application instructions for your specific posting. Bellevue CS applicants apply by email.'],
  ['Review', 'Applications are reviewed for relevant skills, projects, communication, initiative, learning potential, and alignment with available assignments.'],
  ['Interview', 'Selected applicants may be invited to a brief interview to discuss interests, experience, availability, and potential project areas.'],
  ['Onboarding', 'Selected interns receive program expectations, project information, communication procedures, and onboarding materials before beginning work.'],
]

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2" role="list">
      {items.map((item) => (
        <li key={item} className="flex gap-3 rounded-xl border border-green-500/15 bg-dark-secondary/70 p-4 text-sm leading-6 text-neutral-light">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary" aria-hidden="true">✓</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function InternshipsPage() {
  const primaryButtonClass = 'inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3.5 font-bold text-dark transition-all hover:-translate-y-0.5 hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark'

  return (
    <>
      <section id="bellevue-cs" className="px-6 py-16">
        <div className="mx-auto max-w-3xl text-base leading-8 text-neutral-light">
          <p className="font-bold text-primary">Bellevue College · Spring Quarter 2027 · April–June</p>
          <h1 className="mt-4 text-4xl font-extrabold text-white">Computer Science Intern | Software Development &amp; Testing</h1>
          <p className="my-6 rounded-xl border border-green-500/30 bg-dark-secondary p-5">Remote · Unpaid · Academic credit required · 12 hours/week<br />Apply by March 1, 2027 at 5 p.m. Pacific</p>
          <a href="#apply-cs" className={primaryButtonClass}>How to apply</a>
          <h3 className="mt-8 text-xl font-bold text-white">Placement and credit</h3>
          <p className="mt-3">Remote from Washington • Unpaid • 12 hours per week for 10 weeks (120 hours). Hours include meetings, testing and documentation. Weekly meeting times will be agreed in Pacific time around classes. Exact dates will be coordinated with Bellevue within one quarter.</p>
          <p className="mt-4">CivicSpan requires enrollment in an approved college internship course before starting. The proposed placement is designed for two credits. After selection, Bellevue’s CS program chair must approve the posting for credit. Bellevue determines enrollment and credit; selection does not guarantee either.</p>
          <h3 className="mt-8 text-xl font-bold text-white">What you’ll build</h3>
          <p className="mt-3">How can an engineer tell whether a project workspace is ready without changing any files? You’ll build and test a component of Workspace Doctor, a PowerShell tool that checks simulated engineering project folders and configuration files. You’ll work exclusively with fabricated data in a supervised educational sandbox. No client systems, production access or commercial deliverables are involved.</p>
          <h3 className="mt-8 text-xl font-bold text-white">Project milestones</h3>
          <p className="mt-3">Weeks 1–2 | Define requirements. Compare a healthy workspace with a broken one. Write user stories, specify expected folders and configuration values, and build a test matrix with expected results. Agree on learning goals with your mentor.</p>
          <p className="mt-4">Weeks 3–5 | Implement a diagnostic. Write a modular PowerShell check for missing folders, missing configuration files or invalid values. Return the affected item, severity and suggested next step in JSON and a readable console summary. Submit your code through a GitHub pull request and respond to review comments.</p>
          <p className="mt-4">Weeks 6–8 | Test and troubleshoot. Write Pester tests for normal, missing and malformed inputs. Compare actual findings with planted defects, calculate detection rates and count false positives. Check file hashes before and after each run to verify that the tool leaves input files unchanged. Reproduce a failure, document the cause and retest the fix.</p>
          <p className="mt-4">Weeks 9–10 | Validate and present. Ask a peer to follow your setup guide from a fresh checkout. Address feedback and demonstrate your check on both workspaces. Submit your code, tests, sample report, quick-start guide and a short reflection on design tradeoffs.</p>
          <h3 className="mt-8 text-xl font-bold text-white">Computer Science learning outcomes</h3>
          <p className="mt-3">This general CS placement connects problem analysis to a written specification, software design to a working component, and quantitative reasoning to measured test results. Students practice Git, PowerShell, JSON and automated testing, demonstrate teamwork through peer review, and explain technical decisions to a nontechnical audience.</p>
          <h3 className="mt-8 text-xl font-bold text-white">Supervision and evaluation</h3>
          <p className="mt-3">Keisha Ruffner, Founder, leads weekly project meetings and individual check-ins every other week. Students log hours and progress weekly. Midpoint feedback and a final evaluation cover correctness, test quality, troubleshooting, communication, teamwork and follow-through.</p>
          <h3 className="mt-8 text-xl font-bold text-white">Who should apply</h3>
          <p className="mt-3">Bellevue College bachelor’s students in Computer Science, including cybersecurity or data science concentrations, who can commit 12 hours weekly and pursue internship credit. Familiarity with functions, conditionals and basic file handling in any programming language is helpful. Coursework and personal projects count. Prior PowerShell or Bentley experience is not required.</p>
          <h3 id="apply-cs" className="scroll-mt-28 mt-8 text-xl font-bold text-white">How to apply</h3>
          <p className="mt-3">Email info@civicspanitgroup.com by Monday, March 1, 2027, at 5 p.m. Pacific time. Use the subject “Bellevue CS Internship – Spring 2027” and include your résumé, weekly availability, degree emphasis and a short description of a programming problem you solved, how you tested it and what you hope to learn. A GitHub or portfolio link is optional. Shortlisted applicants will be invited to a brief remote interview.</p>
          <a href="mailto:info@civicspanitgroup.com?subject=Bellevue%20CS%20Internship%20%E2%80%93%20Spring%202027" className={primaryButtonClass + ' mt-6'}>Apply by email</a>
        </div>
      </section>

      <section className="border-y border-white/5 bg-dark-secondary/30 px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">Other programs · General overview</p>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Learn by Working on Real Projects</h2>
            <p className="mt-6 text-base leading-8 text-neutral-light">CivicSpan Technologies LLC, DBA CivicSpan IT Group, provides technology operations, infrastructure modernization, cloud, engineering technology, documentation, deployment, and support services for organizations operating in business and public-sector environments.</p>
            <p className="mt-5 text-base leading-8 text-neutral-light">Interns work on defined projects aligned with their skills, academic interests, and CivicSpan&apos;s current business needs. Assignments are designed to produce useful work while giving students practical experience they can discuss in future interviews and professional portfolios.</p>
          </div>
          <div className="rounded-2xl border border-green-500/20 bg-dark-secondary/80 p-7 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">About the work</p>
            <p className="mt-4 text-sm leading-7 text-neutral-light">Projects support the systems, documentation, research, workflows, and digital operations that help CivicSpan serve business and public-sector environments.</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/services" className="font-bold text-primary hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Explore services</Link>
              <Link href="/capabilities" className="font-bold text-primary hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">View capabilities</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">Explore the work</p>
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Areas Interns May Support</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {supportAreas.map((area) => <article key={area} className="rounded-xl border border-green-500/15 bg-dark-secondary/70 p-5 text-sm font-semibold text-neutral-light transition-colors hover:border-primary/50">{area}</article>)}
        </div>
      </section>

      <section className="border-y border-white/5 bg-dark-secondary/30 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">Program experience</p>
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">What Interns Can Expect</h2>
          <div className="mt-10"><CheckList items={expectations} /></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">Student opportunities</p>
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Who We&apos;re Looking For</h2>
        <p className="mt-6 max-w-3xl text-base leading-8 text-neutral-light">CivicSpan welcomes students who are curious, dependable, willing to learn, and interested in solving real technology or business problems. Applicants do not need to already be experts.</p>
        <div className="mt-10"><CheckList items={candidateQualities} /></div>
        <p className="mt-6 text-sm font-semibold leading-7 text-primary">Prior professional technology experience is not required for every internship assignment.</p>
      </section>

      <section className="border-y border-white/5 bg-dark-secondary/30 px-6 py-20">
        <div className="mx-auto max-w-6xl rounded-2xl border border-green-500/20 bg-[radial-gradient(circle_at_top_right,rgba(34,197,94,0.12),transparent_55%),rgba(15,23,42,0.85)] p-7 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Separate cohort · Applications closed</p>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Spring 2027 Technology Internship</h2>
          <dl className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[['Cohort size', 'Up to 10 interns'], ['Application method', 'Handshake'], ['Application deadline', 'October 2, 2026'], ['Program format', 'Remote / project-based depending on assignment'], ['Selection', 'Competitive application review']].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-green-500/15 bg-dark-secondary/80 p-4"><dt className="text-xs font-bold uppercase tracking-wider text-primary">{label}</dt><dd className="mt-2 text-sm font-semibold leading-6 text-white">{value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary">Application process</p>
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Selection Process</h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {selectionSteps.map(([title, copy], index) => <li key={title} className="rounded-2xl border border-green-500/15 bg-dark-secondary/70 p-6"><span className="text-primary text-sm font-extrabold">0{index + 1}</span><h3 className="mt-4 text-xl font-extrabold text-white">{title}</h3><p className="mt-3 text-sm leading-6 text-neutral-light">{copy}</p></li>)}
        </ol>
      </section>

      <section className="border-y border-white/5 bg-dark-secondary/30 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">About CivicSpan</p>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Technology Operations for Organizations That Can&apos;t Afford Downtime</h2>
          <p className="mt-6 max-w-4xl text-base leading-8 text-neutral-light">CivicSpan supports infrastructure and technology operations; Microsoft 365 and cloud; engineering technology; IT documentation and knowledge management; infrastructure modernization; procurement and deployment; and managed support.</p>
          <div className="mt-6 flex flex-wrap gap-5"><Link href="/services" className="font-bold text-primary hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Explore CivicSpan services</Link><Link href="/capabilities" className="font-bold text-primary hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Explore CivicSpan capabilities</Link></div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16"><div className="rounded-2xl border border-green-500/20 bg-dark-secondary/80 p-7 sm:p-10"><p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Equal opportunity</p><p className="mt-4 text-sm leading-7 text-neutral-light">CivicSpan Technologies LLC provides equal opportunity in its internship and employment programs. Applicants are considered based on qualifications, skills, experience, and program requirements without discrimination prohibited by applicable law.</p></div></section>

    </>
  )
}
