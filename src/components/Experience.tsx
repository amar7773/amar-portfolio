import { timeline } from '../data/site'
import { Reveal, Section } from './ui'

export function Experience() {
  return (
    <Section id="experience" title="Experience & education">
      <ol className="relative">
        {/* The rail sits between the date column and the details from md up. */}
        <span aria-hidden className="absolute bottom-3 left-[5px] top-3 w-px bg-white/12 md:left-[calc(14rem+5px)]" />
        {timeline.map((t) => (
          <li key={t.title} className="relative pb-12 pl-9 last:pb-0 md:grid md:grid-cols-[14rem_minmax(0,1fr)] md:pl-0">
            <span
              aria-hidden
              className={`absolute left-0 top-2 size-[11px] rounded-full ring-6 ring-zinc-950 md:left-56 ${t.current ? 'bg-emerald-400 shadow-[0_0_14px_var(--color-emerald-400)]' : 'bg-zinc-500'}`}
            />
            <p className={t.current ? 'font-medium text-emerald-300' : 'text-zinc-400'}>{t.when}</p>
            <Reveal className="mt-2 md:mt-0 md:pl-12">
              <h3 className="text-xl font-semibold sm:text-2xl">{t.title}</h3>
              <p className="mt-1 text-lg text-zinc-300">
                {t.url
                  ? <>{t.place} (<a href={t.url} target="_blank" rel="noreferrer" className="text-cyan-300 underline decoration-cyan-300/40 underline-offset-4 hover:decoration-cyan-300">{t.url.replace('https://', '')}</a>)</>
                  : t.place}
              </p>
              {t.points.length > 0 && (
                <ul className="mt-4 max-w-2xl space-y-2 text-zinc-400">
                  {t.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
