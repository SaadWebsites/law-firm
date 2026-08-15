import { navigate } from '../lib/router'
import type { Attorney } from '../data/attorneys'
import { img } from '../lib/business'

type Props = {
  attorney: Attorney
}

export function AttorneyCard({ attorney }: Props) {
  return (
    <article className="group overflow-hidden rounded-xl border border-line/60 bg-panel transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-black/30">
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={img(attorney.image, 600)}
          alt={`Portrait of ${attorney.name}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand/90 to-transparent p-4 pt-12">
          <h3 className="font-display text-lg font-semibold text-ink">{attorney.name}</h3>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">{attorney.role}</p>
        </div>
      </div>
      <div className="p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-muted">{attorney.education}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {attorney.focus.map((f) => (
            <span key={f} className="rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-muted">
              {f}
            </span>
          ))}
        </div>
        <a
          href="#/attorneys"
          onClick={() => navigate({ name: 'attorneys' })}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-accent transition-colors hover:text-ink"
        >
          Full profile
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
          </svg>
        </a>
      </div>
    </article>
  )
}
