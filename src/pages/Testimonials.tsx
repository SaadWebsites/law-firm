import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { CTASection } from '../components/CTASection'
import { TestimonialCard } from '../components/TestimonialCard'
import { TESTIMONIALS } from '../data/testimonials'

export function Testimonials() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line/60">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,162,95,0.12),transparent_55%)]" />
        </div>
        <div className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Reveal>
            <SectionHeading
              as="h1"
              eyebrow="Client Testimonials"
              title="Results Speak Louder Than Promises"
              description="Every case is personal to us. Here is what clients say about working with Sterling & Vale."
            />
          </Reveal>
          <Reveal delay={120}>
            <div className="mx-auto mt-10 flex w-fit items-center gap-6 rounded-xl border border-line/60 bg-panel px-8 py-5">
              <p className="font-display text-4xl font-bold text-accent">4.9</p>
              <div>
                <div className="flex items-center gap-1 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden="true">
                      <path d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.3 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted">Average client rating</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial, i) => (
            <Reveal key={testimonial.id} delay={(i % 3) * 90}>
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection
        title="Your story could be the next one we tell."
        text="Join hundreds of clients who trusted Sterling & Vale with their most important legal matters."
      />
    </>
  )
}
