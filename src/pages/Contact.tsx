import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { submitConsultation } from '../booking/booking'
import { BUSINESS } from '../lib/business'
import { PRACTICE_AREAS } from '../data/practice'

type Props = {
  practice?: string
}

const inputCls =
  'w-full rounded-lg border border-line bg-brand px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition-colors focus:border-accent'

export function Contact({ practice }: Props) {
  const [preselected, setPreselected] = useState(practice ?? '')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [preferredTime, setPreferredTime] = useState('')
  const [summary, setSummary] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [code, setCode] = useState('')

  useEffect(() => {
    if (practice) setPreselected(practice)
  }, [practice])

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !phone.trim()) return
    setStatus('submitting')
    try {
      const result = await submitConsultation({
        practice: preselected || 'General Inquiry',
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        preferredTime: preferredTime || 'Anytime',
        summary: summary.trim(),
      })
      setCode(result.code)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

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
              eyebrow="Contact Us"
              title="Request a Free Consultation"
              description="Tell us about your situation and we will be in touch within one business day. Your information is always confidential."
            />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8 lg:py-24">
        <Reveal>
          {status === 'success' ? (
            <div className="flex h-full flex-col items-center justify-center rounded-xl border border-accent/40 bg-panel p-10 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-accent/15 text-accent">
                <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <h2 className="mt-6 font-display text-2xl font-semibold text-ink">Request Received</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                Thank you, {name.split(' ')[0]}. Your consultation request has been received. A member of our team will
                contact you within one business day.
              </p>
              <p className="mt-4 rounded-lg border border-line bg-brand px-4 py-2 font-mono text-sm text-accent">
                Confirmation: {code}
              </p>
              <p className="mt-4 text-xs text-muted/70">Prefer to talk now? Call {BUSINESS.phone}.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="rounded-xl border border-line/60 bg-panel p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
                    Full Name *
                  </label>
                  <input
                    id="c-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
                    Email *
                  </label>
                  <input
                    id="c-email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@email.com"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="c-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
                    Phone *
                  </label>
                  <input
                    id="c-phone"
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 000-0000"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="c-practice" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
                    Practice Area
                  </label>
                  <select
                    id="c-practice"
                    value={preselected}
                    onChange={(e) => setPreselected(e.target.value)}
                    className={inputCls}
                  >
                    <option value="">General Inquiry</option>
                    {PRACTICE_AREAS.map((area) => (
                      <option key={area.id} value={area.id}>
                        {area.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="c-time" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
                    Preferred Contact Time
                  </label>
                  <select
                    id="c-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className={inputCls}
                  >
                    <option value="">Anytime</option>
                    <option value="Morning">Morning (9am – 12pm)</option>
                    <option value="Afternoon">Afternoon (12pm – 5pm)</option>
                    <option value="Evening">Evening (5pm – 8pm)</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="c-summary" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
                    Tell Us About Your Case
                  </label>
                  <textarea
                    id="c-summary"
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Briefly describe what happened and what you need help with..."
                    rows={5}
                    className={`${inputCls} resize-y`}
                  />
                </div>
              </div>

              {status === 'error' && (
                <p className="mt-4 rounded-lg border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-300">
                  Your request could not be sent. Please try again or call us directly at {BUSINESS.phone}.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-6 w-full rounded-lg bg-accent px-8 py-4 text-base font-bold text-brand shadow-lg shadow-accent/20 transition-all duration-300 hover:bg-accent-dark hover:shadow-accent/30 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === 'submitting' ? 'Sending...' : 'Request Free Consultation'}
              </button>
              <p className="mt-4 text-xs leading-relaxed text-muted/70">
                By submitting, you agree to be contacted about your inquiry. All information is confidential and
                protected by attorney-client privilege.
              </p>
            </form>
          )}
        </Reveal>

        <Reveal delay={120}>
          <div className="space-y-6">
            <div className="rounded-xl border border-line/60 bg-panel p-6">
              <h2 className="font-display text-lg font-semibold text-ink">Firm Contact</h2>
              <ul className="mt-4 space-y-4 text-sm text-muted">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand text-accent ring-1 ring-line">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.6A2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 2 .7 2.9a2 2 0 01-.4 2.1L8.1 10a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.9.6 2.9.7a2 2 0 011.6 2z" />
                    </svg>
                  </span>
                  <span>
                    <a href={BUSINESS.phoneHref} className="font-bold text-ink hover:text-accent">
                      {BUSINESS.phone}
                    </a>
                    <span className="block text-xs text-muted/70">24/7 response line</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand text-accent ring-1 ring-line">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m2 7 10 6 10-6" />
                    </svg>
                  </span>
                  <a href={`mailto:${BUSINESS.email}`} className="font-bold text-ink hover:text-accent">
                    {BUSINESS.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand text-accent ring-1 ring-line">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 22s8-4.6 8-11a8 8 0 10-16 0c0 6.4 8 11 8 11z" />
                      <circle cx="12" cy="11" r="3" />
                    </svg>
                  </span>
                  <span className="font-bold text-ink">{BUSINESS.address}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-line/60 bg-panel p-6">
              <h2 className="font-display text-lg font-semibold text-ink">Office Hours</h2>
              <ul className="mt-4 space-y-2.5">
                {BUSINESS.hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4 text-sm">
                    <span className="text-muted">{h.day}</span>
                    <span className="font-medium text-ink">{h.time}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-lg border border-accent/30 bg-accent/10 px-4 py-3 text-xs leading-relaxed text-accent">
                Emergency legal matters? Our response line is answered 24 hours a day, 7 days a week.
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
