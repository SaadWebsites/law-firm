import type { ReactNode } from 'react'
import { navigate } from '../lib/router'
import type { PracticeArea } from '../data/practice'

const ICONS: Record<string, ReactNode> = {
  'personal-injury': (
    <path d="M12 2l8 4v6c0 5.25-3.4 9.74-8 11-4.6-1.26-8-5.75-8-11V6l8-4z" />
  ),
  'family-law': (
    <path d="M12 21s-7-4.35-9.5-8.5C1 9.5 3 6.5 6.5 6.5c2 0 3.5 1 4.5 2.5.5-.75 1-1.5 1.5-1.5h0" />
  ),
  'criminal-defense': (
    <path d="M12 3l8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3zm-3 9l2.5 2.5L15 9" />
  ),
  'business-law': (
    <path d="M3 7h18v12H3V7zm2 4h14M8 3h8l1 4H7l1-4zm4 6v3" />
  ),
  'estate-planning': (
    <path d="M14 3H6v18h12V7l-4-4zM14 3v4h4M9 12h6M9 16h6" />
  ),
  'real-estate': (
    <path d="M12 3L2 12h3v9h14v-9h3L12 3zM9 21v-6h6v6" />
  ),
  'employment-law': (
    <path d="M12 14a4 4 0 100-8 4 4 0 000 8zm-7 7c1-3 3.5-5 7-5s6 2 7 5M20 7l2 2 4-4" />
  ),
  'immigration-law': (
    <path d="M12 21s-8-5.5-8-12a8 8 0 0116 0c0 6.5-8 12-8 12zM12 11a2 2 0 100-4 2 2 0 000 4z" />
  ),
}

type Props = {
  area: PracticeArea
}

export function PracticeCard({ area }: Props) {
  return (
    <div className="group relative flex flex-col rounded-xl border border-line/60 bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-black/30">
      <span className="grid h-12 w-12 place-items-center rounded-lg bg-brand text-accent ring-1 ring-line transition-colors group-hover:bg-accent group-hover:text-brand">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {ICONS[area.id]}
        </svg>
      </span>
      <h3 className="mt-5 font-display text-lg font-semibold text-ink">{area.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{area.summary}</p>
      <a
        href="#/practice"
        onClick={() => navigate({ name: 'practice' })}
        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-accent transition-colors hover:text-ink"
      >
        Learn more
        <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      </a>
    </div>
  )
}
