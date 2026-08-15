import type { Testimonial } from '../data/testimonials'

type Props = {
  testimonial: Testimonial
}

export function TestimonialCard({ testimonial }: Props) {
  return (
    <figure className="flex h-full flex-col rounded-xl border border-line/60 bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-black/30">
      <div className="flex items-center gap-1 text-accent" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} viewBox="0 0 20 20" className={`h-4 w-4 ${i < testimonial.rating ? 'fill-current' : 'fill-transparent stroke-current'}`} aria-hidden="true">
            <path d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.3 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
          </svg>
        ))}
      </div>
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink/90">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-5 border-t border-line/60 pt-4">
        <p className="text-sm font-bold text-ink">{testimonial.name}</p>
        <p className="text-xs text-muted">{testimonial.role}</p>
      </figcaption>
    </figure>
  )
}
