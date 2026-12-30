import { skills } from '../data/site'
import { Reveal, Section } from './ui'

export function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="divide-y divide-white/10 border-y border-white/10">
        {skills.map(({ title, icon: Icon, items }) => (
          <Reveal key={title} className="grid gap-5 py-10 md:grid-cols-[18rem_minmax(0,1fr)] md:gap-10">
            <h3 className="flex items-center gap-3 self-start text-xl font-semibold md:pt-1.5">
              <Icon aria-hidden size={23} strokeWidth={1.6} className="shrink-0 text-emerald-300" />{title}
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {items.map((s) => (
                <li key={s} className="rounded-lg border border-white/10 bg-white/3 px-4 py-2 text-zinc-200 transition-colors hover:border-emerald-300/40 hover:bg-emerald-400/8">{s}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
