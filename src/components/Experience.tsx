import { GraduationCap, SquareTerminal } from 'lucide-react'
import { timeline, type TimelineItem } from '../data/site'
import { Reveal, Section } from './ui'

function CurrentRole({ item: t, second }: { item: TimelineItem; second: boolean }) {
  const four = t.points.length === 4
  return (
    <article className={`role overflow-hidden rounded-3xl border border-white/12 ${second ? 'role-cyan' : ''}`}>
      <div className="p-6 sm:p-10 lg:p-12">
        <p className="flex items-center gap-2.5 font-medium text-emerald-300">
          <span aria-hidden className="size-2.5 rounded-full bg-emerald-400 shadow-[0_0_14px_var(--color-emerald-400)]" />{t.when}
        </p>
        <h3 className="mt-4 text-3xl font-semibold leading-none sm:text-5xl">{t.title}</h3>
        {t.focus && <p className="mt-3 text-lg text-emerald-200 sm:text-xl">{t.focus}</p>}
        <p className="mt-4 text-xl text-zinc-200">
          {t.place}
          {t.url && <>, <a href={t.url} target="_blank" rel="noreferrer" className="text-cyan-300 underline decoration-cyan-300/40 underline-offset-4 hover:decoration-cyan-300">{t.url.replace('https://', '')}</a></>}
        </p>
      </div>
      <ul className={`grid gap-px border-t border-white/10 bg-white/10 ${four ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
        {t.points.map((p, i) => {
          const Icon = t.icons?.[i]
          return (
            <li key={p} className={`bg-[#0d0f11] p-6 text-lg leading-snug text-zinc-100 sm:p-8 lg:py-9 ${four ? 'lg:first:pl-12' : 'lg:px-12'}`}>
              {Icon && <Icon aria-hidden size={26} strokeWidth={1.5} className="mb-4 text-cyan-300" />}{p}
            </li>
          )
        })}
      </ul>
    </article>
  )
}

export function Experience() {
  const now = timeline.filter((t) => t.current)
  const earlier = timeline.filter((t) => !t.current)
  return (
    <Section id="experience" title="Experience & education">
      <div className="space-y-5">
        {now.map((t, i) => <Reveal key={t.place}><CurrentRole item={t} second={i % 2 === 1} /></Reveal>)}
      </div>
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
