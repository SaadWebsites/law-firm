import { Button } from './Button'
import { Reveal } from './Reveal'

type Props = {
  title: string
  text?: string
  buttonLabel?: string
}

export function CTASection({ title, text, buttonLabel = 'Request a Free Consultation' }: Props) {
  return (
    <section className="relative overflow-hidden bg-surface">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      </div>
      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h2>
        </Reveal>
        {text && (
          <Reveal delay={80}>
            <p className="max-w-xl text-base leading-relaxed text-muted">{text}</p>
          </Reveal>
        )}
        <Reveal delay={160}>
          <Button to="contact" size="lg">
            {buttonLabel}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
