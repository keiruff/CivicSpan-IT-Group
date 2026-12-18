import Image from 'next/image'

export default function FounderYearReview() {
  return (
    <section aria-labelledby="founder-review-title" className="overflow-hidden rounded-3xl border border-amber-200/25 bg-[#10261e] shadow-xl shadow-black/20">
      <div className="grid grid-cols-1 items-center lg:grid-cols-2">
        <div className="relative overflow-hidden">
          <Image
            src="/year-in-review/cover.jpg"
            alt="The year I bet on myself — golden ocean wave at dawn, Keisha's 2026 year in review"
            width={1536}
            height={1024}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full object-cover"
          />
        </div>
        <div className="p-7 sm:p-10 lg:p-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.15em] text-amber-300">From the Founder · 2026</p>
          <h2 id="founder-review-title" className="mb-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">The Year I Bet on Myself</h2>
          <p className="mb-5 text-base leading-relaxed text-slate-200">
            In 2026, founder Keisha Ruffner turned years of transportation technology experience into CivicSpan IT Group, developed practical technology tools, returned to college, and designed new pathways for aspiring IT professionals.
          </p>
          <p className="mb-7 text-sm leading-relaxed text-slate-300">
            Explore the interactive seven-chapter experience created with ChatGPT for Handshake&apos;s AI Skills Studio Year in Review Challenge. It connects entrepreneurship, engineering technology, education, mentorship, and the mission behind CivicSpan.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="/year-in-review" className="inline-flex items-center justify-center rounded-lg bg-amber-300 px-5 py-3 text-center text-sm font-bold text-slate-950 transition hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300">
              Explore the Interactive Story
            </a>
            <a href="https://app.joinhandshake.com/ai-showcase/projects/3970596" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-lg border border-amber-200/50 px-5 py-3 text-center text-sm font-bold text-amber-200 transition hover:bg-amber-200/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300">
              View Handshake Showcase
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
