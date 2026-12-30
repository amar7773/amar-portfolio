import { ArrowUpRight } from 'lucide-react'
import { archive, mernApps } from '../data/site'
import { Reveal, Section } from './ui'

function Out({ url, children, label }: { url: string; children: string; label?: string }) {
  return (
    <a href={url} target="_blank" rel="noreferrer" aria-label={label} className="group inline-flex min-h-11 items-center gap-1 font-medium text-zinc-100 transition-colors hover:text-emerald-300">
      {children}
      <ArrowUpRight aria-hidden size={17} className="text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-300" />
    </a>
  )
}

export function Archive() {
  return (
    <Section id="archive" title="ML & full-stack archive">
      <Reveal className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/30">
        <div className="grid divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {archive.map((a) => (
            <article key={a.name} className="flex flex-col p-6 transition-colors hover:bg-white/2 sm:p-8">
              <h3 className="text-lg font-semibold leading-snug">{a.name}</h3>
              <p className="mt-3 text-zinc-400">{a.description}</p>
              <p className="mb-5 mt-4 text-sm text-cyan-200">{a.stack.join(', ')}</p>
              <p className="mt-auto flex flex-wrap gap-x-6">
                {a.links.map((l) => <Out key={l.url} url={l.url} label={`${a.name}: ${l.label} on GitHub`}>{l.label}</Out>)}
              </p>
            </article>
          ))}
        </div>
        <article className="flex flex-col gap-x-12 gap-y-2 border-t border-white/10 p-6 sm:flex-row sm:items-center sm:px-8 sm:py-5">
          <h3 className="text-lg font-semibold">MERN web apps</h3>
          <ul className="flex flex-wrap items-center gap-x-8 text-zinc-300">
            {mernApps.map((m) => (
              <li key={m.name} className="flex min-h-11 items-center">
                {m.github ? <Out url={m.github} label={`${m.name} on GitHub`}>{m.name}</Out> : m.name}
              </li>
            ))}
          </ul>
        </article>
      </Reveal>
    </Section>
  )
}
