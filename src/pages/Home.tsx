import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { Button } from '../components/Button'
import { SectionHeading } from '../components/SectionHeading'
import { StatsBand } from '../components/StatsBand'
import { CTASection } from '../components/CTASection'
import { PracticeCard } from '../components/PracticeCard'
import { AttorneyCard } from '../components/AttorneyCard'
import { TestimonialCard } from '../components/TestimonialCard'
import { img } from '../lib/business'
import { HOME_PRACTICE_AREAS } from '../data/practice'
import { ATTORNEYS } from '../data/attorneys'
import { HOME_TESTIMONIALS } from '../data/testimonials'

const STATS = [
  { value: '20+', label: 'Years Combined Experience' },
  { value: '2,400+', label: 'Cases Resolved' },
  { value: '$120M+', label: 'Recovered for Clients' },
  { value: '98%', label: 'Client Satisfaction' },
]

const PROCESS = [
  {
    step: '01',
    title: 'Free Consultation',
    text: 'Share your story in a confidential, no-pressure call or office visit. We listen first and give you an honest assessment.',
  },
  {
    step: '02',
    title: 'Case Strategy',
    text: 'We investigate, gather evidence and map out the strongest path forward — with clear timelines and no surprises.',
  },
  {
    step: '03',
    title: 'Aggressive Representation',
    text: 'We negotiate firmly on your behalf and, when necessary, take your case to trial with a proven courtroom team.',
  },
  {
    step: '04',
    title: 'Resolution & Results',
    text: 'We fight for the best possible outcome and keep you informed at every step until your matter is resolved.',
  },
]

const WHY_US = [
  'No fee unless we win on injury cases',
  'Direct access to your attorney — no hand-offs',
  '20+ years of courtroom experience',
  'Clear, honest communication at every step',
  'Multilingual legal support',
  'Free, confidential consultations',
]

const FAQS = [
  {
    q: 'How much does a consultation cost?',
    a: 'Your first consultation is completely free and confidential. You will get an honest assessment of your case with no obligation to hire us.',
  },
  {
    q: 'How long will my case take?',
    a: 'It depends on the matter. Some cases resolve in weeks; complex litigation can take a year or more. We provide realistic timelines early and keep you updated throughout.',
  },
  {
    q: 'What are your fees?',
    a: 'Personal injury cases are handled on a contingency basis — you pay nothing unless we recover compensation. Business, estate and other matters are billed transparently, with fee agreements explained upfront.',
  },
  {
    q: 'Will I work directly with an attorney?',
    a: 'Yes. You will have direct access to the attorney handling your case — not a call center. We answer your calls and return every message.',
  },
  {
    q: 'Do you handle cases outside Charlotte?',
    a: 'We serve clients across North Carolina and handle matters in state and federal courts throughout the region. Call us to discuss your location.',
  },
]

export function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(201,162,95,0.14),transparent_55%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px]" />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Sterling &amp; Vale Law Group
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
                Serious Counsel.
                <br />
                Honest Advice.
                <br />
                <span className="text-accent">Fierce Advocacy.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                For over two decades, we have protected the rights of families, businesses and communities across North
                Carolina. When it matters most, call a team that will answer — and fight.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button to="contact" size="lg">
                  Request a Free Consultation
                </Button>
                <Button to="practice" variant="outline" size="lg">
                  Our Practice Areas
                </Button>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-line/60 pt-6">
                <div>
                  <p className="font-display text-xl font-bold text-ink">24/7</p>
                  <p className="text-xs uppercase tracking-wider text-muted">Response Line</p>
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-ink">No Win, No Fee</p>
                  <p className="text-xs uppercase tracking-wider text-muted">Injury Cases</p>
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-ink">Free</p>
                  <p className="text-xs uppercase tracking-wider text-muted">First Consultation</p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-4 rounded-2xl border border-accent/30" aria-hidden="true" />
              <div className="overflow-hidden rounded-xl">
                <img
                  src={img('photo-1497366216548-37526070297c', 900)}
                  alt="The Sterling & Vale team in the firm's Charlotte office"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-4 rounded-xl border border-line/60 bg-panel px-5 py-4 shadow-2xl shadow-black/40 sm:-left-8">
                <p className="font-display text-2xl font-bold text-accent">$120M+</p>
                <p className="text-xs uppercase tracking-wider text-muted">Recovered for Clients</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <StatsBand stats={STATS} />

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Practice Areas"
            title="Legal Help When You Need It Most"
            description="From serious injuries to family matters and business disputes, our attorneys cover the legal issues that shape your life."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HOME_PRACTICE_AREAS.map((area, i) => (
            <Reveal key={area.id} delay={(i % 3) * 90}>
              <PracticeCard area={area} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={120} className="mt-10 text-center">
          <Button to="practice" variant="outline" size="lg">
            View All Practice Areas
          </Button>
        </Reveal>
      </section>

      <section className="bg-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="How It Works"
              title="A Clear Path Forward"
              description="We make the legal process straightforward, so you always know where your case stands."
            />
          </Reveal>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((item, i) => (
              <Reveal key={item.step} delay={i * 90} as="li" className="relative rounded-xl border border-line/60 bg-panel p-6">
                <span className="font-display text-3xl font-bold text-accent/40">{item.step}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <Reveal className="relative order-2 lg:order-1">
          <div className="overflow-hidden rounded-xl">
            <img
              src={img('photo-1556761175-5973dc0f32e7', 800)}
              alt="Attorneys meeting with a client"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute -top-5 right-4 rounded-xl border border-accent/50 bg-brand px-5 py-3 shadow-xl shadow-black/40">
            <p className="font-display text-lg font-bold text-accent">Trusted</p>
            <p className="text-xs uppercase tracking-wider text-muted">Since 2004</p>
          </div>
        </Reveal>
        <div className="order-1 lg:order-2">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Why Choose Us"
              title="A Firm That Fights Like Your Future Depends On It"
              description="Because it does. Here is what clients can expect when they choose Sterling & Vale."
            />
          </Reveal>
          <ul className="mt-8 space-y-4">
            {WHY_US.map((item, i) => (
              <Reveal key={item} delay={i * 70} as="li" className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-sm leading-relaxed text-ink/90 sm:text-base">{item}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={420} className="mt-8">
            <Button to="contact" size="lg">
              Speak With an Attorney
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Our Attorneys"
              title="Experience You Can Trust"
              description="Seasoned advocates with a reputation for preparation, persistence and results."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ATTORNEYS.map((attorney, i) => (
              <Reveal key={attorney.id} delay={(i % 4) * 80}>
                <AttorneyCard attorney={attorney} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Client Results"
            title="What Our Clients Say"
            description="The people we represent are the measure of our work."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {HOME_TESTIMONIALS.map((testimonial, i) => (
            <Reveal key={testimonial.id} delay={i * 90}>
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={150} className="mt-10 text-center">
          <Button to="testimonials" variant="outline" size="lg">
            Read More Reviews
          </Button>
        </Reveal>
      </section>

      <section className="bg-surface">
        <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Questions, Answered"
              description="Some of the things clients ask us most. Have a specific question? Contact us anytime."
            />
          </Reveal>
          <div className="mt-10 space-y-3">
            {FAQS.map((faq, i) => {
              const open = openFaq === i
              return (
                <Reveal key={faq.q} delay={i * 60}>
                  <div className="overflow-hidden rounded-xl border border-line/60 bg-panel">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      aria-expanded={open}
                    >
                      <span className="text-sm font-bold text-ink sm:text-base">{faq.q}</span>
                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-accent/50 text-accent transition-transform duration-300 ${
                          open ? 'rotate-45' : ''
                        }`}
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </button>
                    <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{faq.a}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <CTASection
        title="Facing a legal challenge? Talk to us today."
        text="Your first consultation is free, confidential and entirely without obligation. Let us show you what real advocacy looks like."
      />
    </>
  )
}
