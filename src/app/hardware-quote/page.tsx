import Hero from '@/components/Hero'
import HardwareQuoteForm from '@/components/HardwareQuoteForm'
import { pageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'

export const metadata: Metadata = pageMetadata(
  'Government Hardware Procurement Quote | CivicSpan IT Group',
  'Request a public-sector IT hardware quote from Virginia SWaM #845315. Share Dell, Cisco, Epson or multi-vendor equipment needs, quantities, specifications and delivery timeline.',
  '/hardware-quote',
)

export default function HardwareQuotePage() {
  return (
    <>
      <Hero
        title="Request a Government or Business Hardware Quote"
        description="Multi-vendor IT equipment sourcing for government prime contractors, engineering teams, agencies, and businesses."
      />
      <section aria-label="Hardware quote intake" className="mx-auto max-w-4xl px-4 pb-20 pt-10 sm:px-6">
        <p className="mb-8 max-w-3xl text-neutral-light">
          Share what you need from Dell Technologies, Cisco, Epson, or Ergotron, along with your quantities
          and deployment timeline. CivicSpan will review your request and follow up about availability,
          configuration, and itemized pricing.
        </p>
        <aside className="mb-8 rounded-xl border border-primary/40 p-5">
          <h2 className="text-xl font-semibold">CivicSpan quote portal</h2>
          <p className="my-3 text-neutral-light">
            Request pricing from your phone or computer and get a reference number.
            Already sent a request? Use your work email to open a quote we’ve issued.
          </p>
          <a href="https://civicspan-quotes.lovable.app/" className="inline-block py-2 font-semibold text-primary underline underline-offset-4">
            Open the quote portal
          </a>
        </aside>
        <HardwareQuoteForm />
        <p className="mt-8 text-neutral-light">Planning a public-sector bid? Review our <a href="/capabilities" className="font-semibold text-primary underline">SWaM-certified procurement and teaming capabilities</a> before submitting your requirements.</p>
      </section>
    </>
  )
}
