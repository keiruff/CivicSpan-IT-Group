import { pageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = pageMetadata("Technology Internships & Workforce Partnerships | CivicSpan IT Group", "Remote academic-credit technology internships: PowerShell software testing, engineering IT, cloud security and business analysis. Spring 2027 cohort and Bellevue College computer science placement.", "/internships")

const tracks = [
  { title: 'IT, Cloud & Software Development', body: 'Develop PowerShell diagnostics, test simulated engineering workspaces, review sample cloud security configurations and produce technical guides.' },
  { title: 'Technology Business Analysis & Operations', body: 'Map a simulated IT process, write requirements and acceptance criteria, analyze test findings, and prepare recommendations and reports.' },
  { title: 'Marketing & Communications', body: 'Practice audience research, technical communication and accessible educational materials using approved sample scenarios and mentor feedback.' },
]

const expectations = [
  'Weekly group meetings and individual check-ins every other week',
  'Learning objectives, defined milestones and documented feedback',
  'GitHub collaboration, version control and review of technical work',
  'Supervised educational sandbox with fabricated data; no production access',
  'Weekly hour and progress tracking for academic coordination',
  'Final demonstration, reflection and evaluation',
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
      <section className="relative overflow-hidden px-6 py-20 sm:py-28 text-center">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_45%_at_50%_0%,rgba(34,197,94,0.16),transparent)]" />
        <div className="relative z-10 mx-auto max-w-5xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-primary">CivicSpan Technology Workforce Development</p>
          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl">Build skills by solving engineering technology problems</h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-neutral-light sm:text-lg">Students learn how technology supports engineering, transportation and public infrastructure by developing software utilities, testing configurations, documenting technical processes and presenting their findings in a supervised remote sandbox.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#spring-cohort" className={primaryButtonClass}>Spring 2027 Cohort</a>
            <a href="#bellevue-cs" className="rounded-lg border border-primary/50 px-6 py-3.5 font-bold text-primary hover:bg-primary/10">Bellevue CS Posting</a>
            <Link href="/workforce-development" className="rounded-lg border border-primary/50 px-6 py-3.5 font-bold text-primary hover:bg-primary/10">Workforce Development</Link>
          </div>
        </div>
      </section>

      <section id="spring-cohort" className="scroll-mt-24 border-y border-white/5 bg-dark-secondary/30 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">General Spring 2027 cohort · Applications closed</p>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">A guided, academic-credit learning experience</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-neutral-light">The general Spring 2027 cohort is preparing for a remote, unpaid, credit-only internship, averaging approximately eight hours a week. Participants will work toward defined learning objectives through simulated projects, weekly collaboration, individual feedback and a final evaluation. Academic credit is determined by each student&apos;s institution.</p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[['Jan 11 – Apr 23', 'Planned 2027 dates'], ['120 hours', 'Planned learning hours'], ['Remote', 'Supervised collaboration'], ['Academic credit', 'Unpaid; institution approval required']].map(([value, label]) => (
              <div key={label} className="rounded-xl border border-green-500/20 bg-dark-secondary/80 p-5">
                <dt className="text-xs font-bold uppercase tracking-wider text-primary">{label}</dt>
                <dd className="mt-2 text-xl font-extrabold text-white">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-neutral-muted">The October 2, 2026 application deadline for this cohort has passed. The Bellevue College posting below is a separate opportunity with its own dates and requirements.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Three learning tracks</h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {tracks.map((track) => (
            <article key={track.title} className="rounded-2xl border border-green-500/20 bg-dark-secondary/80 p-6">
              <h3 className="text-xl font-bold text-primary">{track.title}</h3>
              <p className="mt-4 text-sm leading-7 text-neutral-light">{track.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-green-500/20 bg-dark-secondary/80 p-7 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Featured educational project</p>
          <h3 className="mt-3 text-2xl font-extrabold text-white">ProjectWise Workspace Doctor</h3>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-neutral-light">How can engineers identify missing folders, invalid configuration values or workspace errors without altering their project files? Students practice building and testing PowerShell diagnostic checks against fabricated workspaces, documenting defects and presenting results. The program uses a restricted cohort repository for collaboration and code review.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/tools-and-utilities" className="font-bold text-primary hover:underline">Explore CivicSpan software tools</Link>
            <a href="https://github.com/keiruff/civicspan-spring-2027-workspace-doctor" className="font-bold text-primary hover:underline" target="_blank" rel="noopener noreferrer">Cohort GitHub repository (authorized participants)</a>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-dark-secondary/30 px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Mentorship, milestones and academic coordination</h2>
          <div className="mt-8"><CheckList items={expectations} /></div>
        </div>
      </section>

      <section id="academic-credit" className="scroll-mt-32 mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Academic credit: what students and coordinators should know</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-neutral-light">College requirements differ. CivicSpan coordinates the learning plan with each student and institution before a placement begins.</p>
        <div className="mt-7 divide-y divide-green-500/20 rounded-2xl border border-green-500/20 bg-dark-secondary/80 px-6 sm:px-8">
          {[
            ['Does the internship guarantee college credit?', 'No. The institution decides whether the project, supervision and hours qualify for its specific internship course. Students must obtain approval and enroll in the required course before beginning.'],
            ['What if my major requires more than 120 hours?', 'Ask your academic adviser or internship coordinator to verify the required hours and whether a different credit or experiential learning option is available. Do not assume that transcript recognition or general elective credit satisfies a major requirement. Any different placement schedule would need prior agreement.'],
            ['How are academic hours and progress documented?', 'Students track hours and progress weekly. CivicSpan provides regular feedback and a final evaluation. Confirm with your school which activities count toward required hours, which forms are needed, and submission deadlines.'],
            ['Will there be future cohorts or paid internships?', 'Future cohorts are being explored. The general Spring 2027 cohort is closed and unpaid. Separate sponsored placements are proposed, subject to funding and eligibility. No paid placement is guaranteed.'],
            ['Do I need professional experience or certifications?', 'No professional certification is required for the general cohort. Students should be ready to learn, meet deadlines, communicate reliably and participate remotely. Specific postings may have their own academic or technical prerequisites.'],
          ].map(([question, answer]) => (
            <details key={question} className="group py-5">
              <summary className="cursor-pointer font-bold leading-6 text-white hover:text-primary">{question}</summary>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-neutral-light">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="partnerships" className="scroll-mt-32 mx-auto max-w-6xl px-6 pb-16">
        <div className="rounded-2xl border border-green-500/20 bg-dark-secondary/80 p-7 sm:p-10">
          <h2 className="text-3xl font-extrabold text-white">Beyond college internships</h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-neutral-light">CivicSpan is developing additional learning opportunities through proposed high school work-based learning, employer-sponsored placements, micro-internships and community career exploration. Educators and employers can work with us to define learning goals and review proposed placements.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/workforce-development" className={primaryButtonClass}>Explore Workforce Development</Link>
            <Link href="/workforce-development#sponsorship" className="rounded-lg border border-primary/50 px-6 py-3.5 font-bold text-primary hover:bg-primary/10">Discuss Student Sponsorship</Link>
          </div>
        </div>
      </section>

      <section id="bellevue-cs" className="px-6 py-16">
        <div className="mx-auto max-w-3xl text-base leading-8 text-neutral-light">
          <p className="font-bold text-primary">Bellevue College · Spring Quarter 2027 · April–June</p>
          <h2 className="mt-4 text-4xl font-extrabold text-white">Computer Science Intern | Software Development &amp; Testing</h2>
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

      <section className="mx-auto max-w-5xl px-6 py-16"><div className="rounded-2xl border border-green-500/20 bg-dark-secondary/80 p-7 sm:p-10"><p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Equal opportunity</p><p className="mt-4 text-sm leading-7 text-neutral-light">CivicSpan Technologies LLC provides equal opportunity in its internship and employment programs. Applicants are considered based on qualifications, skills, experience, and program requirements without discrimination prohibited by applicable law.</p></div></section>

    </>
  )
}
