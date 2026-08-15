import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { CTASection } from '../components/CTASection'
import { AttorneyCard } from '../components/AttorneyCard'
import { ATTORNEYS } from '../data/attorneys'

export function Attorneys() {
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
              eyebrow="Our Attorneys"
              title="The People Behind the Reputation"
              description="A team of trial-tested attorneys who bring strategy, preparation and genuine care to every matter."
            />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ATTORNEYS.map((attorney, i) => (
            <Reveal key={attorney.id} delay={(i % 4) * 80}>
              <AttorneyCard attorney={attorney} />
            </Reveal>
          ))}
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {ATTORNEYS.map((attorney, i) => (
            <Reveal key={attorney.id} delay={i * 90}>
              <div className="rounded-xl border border-line/60 bg-panel p-6">
                <h2 className="font-display text-xl font-semibold text-ink">{attorney.name}</h2>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-accent">{attorney.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{attorney.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection
        title="Ready to work with a team that cares?"
        text="Meet with an attorney personally and get honest answers about your situation — free and confidential."
      />
    </>
  )
}
