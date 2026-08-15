import { navigate } from '../lib/router'
import { BUSINESS } from '../lib/business'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a
      href="#/"
      onClick={() => navigate({ name: 'home' })}
      className={`inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 rounded-lg ${className}`}
      aria-label={`${BUSINESS.name} - Home`}
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-panel to-brand ring-1 ring-line">
        <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden="true">
          <rect x="30" y="10" width="4" height="44" rx="2" fill="#c9a25f" />
          <path d="M12 24h40l-5 9H17z" fill="none" stroke="#c9a25f" strokeWidth="3" strokeLinejoin="round" />
          <path d="M18 33v8c0 5.2 5.2 6 8 6s8-.8 8-6v-8" fill="none" stroke="#c9a25f" strokeWidth="3" strokeLinejoin="round" />
          <path d="M46 33v8c0 5.2-5.2 6-8 6s-8-.8-8-6v-8" fill="none" stroke="#c9a25f" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="hidden flex-col leading-tight sm:flex">
        <span className="font-display text-base font-semibold tracking-wide text-ink">Sterling &amp; Vale</span>
        <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent">Law Group</span>
      </span>
    </a>
  )
}
