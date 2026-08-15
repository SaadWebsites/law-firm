import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { StatsBand } from '../components/StatsBand'
import { CTASection } from '../components/CTASection'
import { img } from '../lib/business'

const STATS = [
  { value: '2004', label: 'Firm Founded' },
  { value: '20+', label: 'Years Combined Experience' },
  { value: '2,400+', label: 'Cases Resolved' },
  { value: '$120M+', label: 'Recovered for Clients' },
]

const VALUES = [
  {
    title: 'Integrity',
    text: 'We tell you the truth — even when it is not what you want to hear. No inflated promises, no surprises.',
  },
  {
    title: 'Preparation',
    text: 'Cases are won before trial. We investigate relentlessly and never walk into a room unprepared.',
  },
  {
    title: 'Communication',
    text: 'You will always know where your case stands. We answer calls and keep you informed at every step.',
  },
  {
    title: 'Compassion',
    text: 'Behind every case is a person. We treat your matter with the care and urgency it deserves.',
  },
]

export function About() {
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
              eyebrow="About the Firm"
              title="Two Decades of Standing Up for People"
              description="Founded in 2004, Sterling & Vale has built a reputation on results, honesty and a simple belief: everyone deserves a strong voice."
            />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl border border-accent/30" aria-hidden="true" />
            <div className="overflow-hidden rounded-xl">
              <img
                src={img('photo-1497366216548-37526070297c', 900)}
                alt="Sterling & Vale law offices"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">Our Story</h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
            <p>
              Sterling &amp; Vale began with two attorneys, one small office and a shared conviction: that legal help
              should be accessible, honest and relentlessly effective. Eleanor Sterling and Marcus Vale built a firm
              where clients are partners in their own cases, never numbers in a file.
            </p>
            <p>
              Two decades later, that principle still guides every decision we make. Our attorneys have recovered over
              $120 million for clients, defended hundreds in court and helped thousands of families plan for the future.
            </p>
            <p>
              Today, the firm serves families, businesses and individuals across North Carolina — and we answer the
              phone ourselves.
            </p>
          </div>
        </Reveal>
      </section>

      <StatsBand stats={STATS} />

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading eyebrow="What We Stand For" title="The Values Behind Every Case" />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value, i) => (
            <Reveal key={value.title} delay={i * 80}>
              <div className="h-full rounded-xl border border-line/60 bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
                <h3 className="font-display text-lg font-semibold text-accent">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{value.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <Reveal>
            <div className="overflow-hidden rounded-xl">
              <img
                src={img('photo-1556761175-5973dc0f32e7', 800)}
                alt="The Sterling & Vale team collaborating"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading
              align="left"
              eyebrow="Our Commitment"
              title="A Promise to Every Client"
              description="We will return your calls, prepare thoroughly, communicate honestly and fight without hesitation."
            />
            <ul className="mt-8 space-y-4">
              {[
                'Free, confidential first consultation',
                'Direct access to the attorney handling your case',
                'Transparent fees, explained before you commit',
                'No fee unless we win on injury cases',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-sm leading-relaxed text-ink/90 sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Meet the team and see what we can do for you."
        text="Schedule a free consultation today and experience the difference of a firm that treats you like a person."
      />
    </>
  )
}
