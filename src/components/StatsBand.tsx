import { Reveal } from './Reveal'

export type Stat = { value: string; label: string }

type Props = {
  stats: Stat[]
}

export function StatsBand({ stats }: Props) {
  return (
    <div className="border-y border-line/60 bg-surface">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-y-10 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 90} className="text-center">
            <p className="font-display text-3xl font-bold text-accent sm:text-4xl">{stat.value}</p>
            <p className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-muted">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
