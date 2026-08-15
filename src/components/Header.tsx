import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import { useRoute, navigate } from '../lib/router'
import { Logo } from './Logo'

const NAV = [
  { label: 'Home', to: 'home' },
  { label: 'Practice Areas', to: 'practice' },
  { label: 'Attorneys', to: 'attorneys' },
  { label: 'Testimonials', to: 'testimonials' },
  { label: 'About', to: 'about' },
  { label: 'Contact', to: 'contact' },
] as const

function BookCta({ className = '' }: { className?: string }) {
  return (
    <a
      href="#/contact"
      onClick={() => navigate({ name: 'contact' })}
      onMouseMove={(e: MouseEvent<HTMLAnchorElement>) => {
        const el = e.currentTarget
        const rect = el.getBoundingClientRect()
        el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
        el.style.setProperty('--my', `${e.clientY - rect.top}px`)
      }}
      className={`btn-cta inline-flex items-center gap-2 font-bold ${className}`}
    >
      <span className="btn-cta-spot" aria-hidden="true" />
      <span className="whitespace-nowrap">Free Consultation</span>
      <svg
        className="cta-arrow h-4 w-4 max-sm:hidden"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    </a>
  )
}

export function Header() {
  const route = useRoute()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [route])

  const isActive = (to: string) => route.name === to

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-brand/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((item) => (
            <a
              key={item.to}
              href={`#/${item.to}`}
              onClick={() => navigate({ name: item.to })}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive(item.to) ? 'text-accent' : 'text-muted hover:text-ink'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <BookCta className="px-3 py-2 text-xs sm:px-5 sm:py-2.5 sm:text-sm" />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-line text-ink transition-colors hover:border-accent hover:text-accent lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-line/60 bg-brand/95 lg:hidden" aria-label="Mobile">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {NAV.map((item) => (
              <a
                key={item.to}
                href={`#/${item.to}`}
                onClick={() => navigate({ name: item.to })}
                className={`rounded-md px-3 py-3 text-base font-medium transition-colors ${
                  isActive(item.to) ? 'text-accent' : 'text-ink hover:bg-panel'
                }`}
              >
                {item.label}
              </a>
            ))}
            <BookCta className="mt-3 flex w-full px-7 py-3.5 text-base sm:hidden" />
          </div>
        </nav>
      )}
    </header>
  )
}
