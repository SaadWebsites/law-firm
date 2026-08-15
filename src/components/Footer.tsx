import { useRoute, navigate } from '../lib/router'
import { Logo } from './Logo'
import { BUSINESS } from '../lib/business'
import { PRACTICE_AREAS } from '../data/practice'

const QUICK_LINKS = [
  { label: 'Home', to: 'home' },
  { label: 'Practice Areas', to: 'practice' },
  { label: 'Our Attorneys', to: 'attorneys' },
  { label: 'Client Testimonials', to: 'testimonials' },
  { label: 'About the Firm', to: 'about' },
  { label: 'Contact', to: 'contact' },
]

export function Footer() {
  const route = useRoute()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line/60 bg-surface">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {BUSINESS.tagline}. For over two decades, {BUSINESS.shortName} has protected the rights of families,
            businesses and communities across North Carolina.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-ink">Quick Links</h3>
          <ul className="mt-4 space-y-2.5">
            {QUICK_LINKS.map((link) => (
              <li key={link.to}>
                <a
                  href={`#/${link.to}`}
                  onClick={() => navigate({ name: link.to as never })}
                  className={`text-sm transition-colors hover:text-accent ${
                    route.name === link.to ? 'text-accent' : 'text-muted'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-ink">Practice Areas</h3>
          <ul className="mt-4 space-y-2.5">
            {PRACTICE_AREAS.slice(0, 6).map((area) => (
              <li key={area.id}>
                <a
                  href={`#/${area.id}`}
                  onClick={() => navigate({ name: 'practice' })}
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  {area.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-ink">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li>
              <a href={BUSINESS.phoneHref} className="transition-colors hover:text-accent">
                {BUSINESS.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${BUSINESS.email}`} className="transition-colors hover:text-accent">
                {BUSINESS.email}
              </a>
            </li>
            <li>{BUSINESS.address}</li>
          </ul>
          <ul className="mt-4 space-y-2 border-t border-line/60 pt-4">
            {BUSINESS.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4 text-xs text-muted">
                <span>{h.day}</span>
                <span className="text-ink/80">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line/60">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left lg:px-8">
          <p className="text-xs text-muted">
            &copy; {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="text-[11px] text-muted/70">Attorney Advertising. Prior results do not guarantee a similar outcome.</p>
        </div>
      </div>
    </footer>
  )
}
