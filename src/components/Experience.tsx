import { Boxes, GraduationCap, MonitorUp, Radar, SquareTerminal } from 'lucide-react'
import { timeline, type TimelineItem } from '../data/site'
import { Reveal, Section } from './ui'

/** Icons for the current role's points, in order. */
const icons = [Boxes, MonitorUp, Radar]

function CurrentRole({ item: t }: { item: TimelineItem }) {
  return (
    <article className="role overflow-hidden rounded-3xl border border-white/12">
      <div className="p-6 sm:p-10 lg:p-12">
        <p className="flex items-center gap-2.5 font-medium text-emerald-300">
          <span aria-hidden className="size-2.5 rounded-full bg-emerald-400 shadow-[0_0_14px_var(--color-emerald-400)]" />{t.when}
        </p>
        <h3 className="mt-4 text-3xl font-semibold leading-none sm:text-5xl">{t.title}</h3>
        <p className="mt-4 text-xl text-zinc-200">
          {t.place}
          {t.url && <>, <a href={t.url} target="_blank" rel="noreferrer" className="text-cyan-300 underline decoration-cyan-300/40 underline-offset-4 hover:decoration-cyan-300">{t.url.replace('https://', '')}</a></>}
        </p>
      </div>
      <ul className="grid divide-y divide-white/10 border-t border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
        {t.points.map((p, i) => {
          const Icon = icons[i % icons.length]
          return (
            <li key={p} className="p-6 text-lg leading-snug text-zinc-100 sm:p-8 lg:px-12 lg:py-9">
              <Icon aria-hidden size={26} strokeWidth={1.5} className="mb-4 text-cyan-300" />{p}
            </li>
          )
        })}
      </ul>
    </article>
  )
}

export function Experience() {
  const [now, ...earlier] = timeline
  return (
    <Section id="experience" title="Experience & education">
      <Reveal><CurrentRole item={now} /></Reveal>
      <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        {earlier.map((t) => {
          const Icon = t.points.length ? SquareTerminal : GraduationCap
          return (
            <Reveal key={t.title} className={t.points.length ? 'md:col-span-2 lg:col-span-1' : ''}>
              <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-[#0d0d10] p-6 sm:p-8">
                <p className="flex items-center justify-between gap-4 text-zinc-400">{t.when}<Icon aria-hidden size={24} strokeWidth={1.5} className="text-emerald-300" /></p>
                <h3 className="mt-8 text-2xl font-semibold leading-tight sm:text-3xl">{t.title}</h3>
                <p className="mt-2 text-lg leading-snug text-zinc-300">{t.place}</p>
                {t.points.map((p) => <p key={p} className="mt-4 text-zinc-400">{p}</p>)}
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
