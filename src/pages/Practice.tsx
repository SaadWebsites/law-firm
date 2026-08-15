import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { CTASection } from '../components/CTASection'
import { navigate } from '../lib/router'
import { img } from '../lib/business'
import { PRACTICE_AREAS } from '../data/practice'

export function Practice() {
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
              eyebrow="Practice Areas"
              title="Comprehensive Legal Representation"
              description="Whatever you are facing, our attorneys have the experience to guide you — from one call to final resolution."
            />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="space-y-16">
          {PRACTICE_AREAS.map((area, i) => {
            const flip = i % 2 === 1
            return (
              <article key={area.id} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <Reveal className={flip ? 'lg:order-2' : ''}>
                  <div className="overflow-hidden rounded-xl">
                    <img
                      src={img(area.image, 800)}
                      alt={area.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                </Reveal>
                <Reveal delay={100} className={flip ? 'lg:order-1' : ''}>
                  <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">{area.title}</h2>
                  <p className="mt-4 text-base leading-relaxed text-muted">{area.description}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {area.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-ink/90">
                        <span className="mt-0.5 text-accent">
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#/contact?practice=personal-injury"
                    onClick={() => navigate({ name: 'contact', practice: area.id })}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-accent transition-colors hover:text-ink"
                  >
                    Discuss this case type
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </a>
                </Reveal>
              </article>
            )
          })}
        </div>
      </section>

      <CTASection
        title="Not sure if we handle your case?"
        text="Call us for a free, confidential conversation. If we cannot help, we will point you to someone who can."
      />
    </>
  )
}
