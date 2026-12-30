import { ArrowUpRight } from 'lucide-react'
import { archive, mernApps } from '../data/site'
import { ModelArt } from './ModelArt'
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
      <div className="grid gap-5 md:grid-cols-3">
        {archive.map((a) => (
          <Reveal key={a.name}>
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d10] transition-colors hover:border-white/22">
              <div className="border-b border-white/8 bg-zinc-950/60 px-6 py-7"><ModelArt art={a.art} /></div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-xl font-semibold leading-snug">{a.name}</h3>
                <p className="mt-3 text-zinc-400">{a.description}</p>
                <p className="mb-5 mt-4 text-sm text-cyan-200">{a.stack.join(', ')}</p>
                <p className="mt-auto flex flex-wrap gap-x-6">
                  {a.links.map((l) => <Out key={l.url} url={l.url} label={`${a.name}: ${l.label} on GitHub`}>{l.label}</Out>)}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-5 rounded-3xl border border-white/10 bg-[#0d0d10]">
        <article className="flex flex-col gap-x-12 gap-y-2 p-6 sm:flex-row sm:items-center sm:px-8 sm:py-5">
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
