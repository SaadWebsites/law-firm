type Props = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
}

export function SectionHeading({ eyebrow, title, description, align = 'center', as = 'h2' }: Props) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left'
  const Heading = as
  return (
    <div className={`max-w-2xl ${alignCls}`}>
      {eyebrow && (
        <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">
          {align === 'center' && <span className="hidden h-px w-8 bg-accent/50 sm:block" />}
          {eyebrow}
          {align === 'center' && <span className="hidden h-px w-8 bg-accent/50 sm:block" />}
        </p>
      )}
      <Heading className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</Heading>
      {description && <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>}
    </div>
  )
}
