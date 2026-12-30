import type { CSSProperties, PointerEvent } from 'react'
import { ExternalLink, GitBranch, MessageCircle } from 'lucide-react'
import { projects, type Project } from '../data/site'
import { Reveal, Section, Tags } from './ui'

type Ask = { onAsk: (project: string) => void }
const order = (i: number) => ({ '--i': i }) as CSSProperties

/** Steps drawn as a row on normal cards and as a column on wide ones. */
function Diagram({ project: { flow, modules, wide } }: { project: Project }) {
  if (modules)
    return (
      <ul aria-label="Modules" className="grid w-full grid-cols-2 gap-2.5">
        {modules.map((m, i) => (
          <li key={m} style={order(i)} className={`cell flex items-center justify-center rounded-lg border border-white/10 bg-white/3 px-3 text-center text-[15px] text-zinc-200 ${wide ? 'min-h-22' : 'min-h-13'}`}>{m}</li>
        ))}
      </ul>
    )
  if (!flow) return null
  if (wide)
    return (
      <ol aria-label="How it works" className="w-full">
        {flow.map((s, i) => (
          <li key={s.label} className="relative flex gap-5 pb-8 last:pb-0">
            {i < flow.length - 1 && <span aria-hidden style={order(i)} className="wire wire-down bottom-0 left-[6.5px] top-2 w-px" />}
            <span aria-hidden style={order(i)} className="node relative mt-1.5 size-3.5 shrink-0" />
            <span>
              <span className="block font-medium text-zinc-100">{s.label}</span>
              <span className="mt-0.5 block text-[15px] text-zinc-400">{s.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    )
  return (
    <ol aria-label="How it works" className="grid w-full" style={{ gridTemplateColumns: `repeat(${flow.length}, minmax(0, 1fr))` }}>
      {flow.map((s, i) => (
        <li key={s.label} className="relative flex flex-col items-center text-center">
          {i < flow.length - 1 && <span aria-hidden style={order(i)} className="wire left-1/2 top-[6.5px] h-px w-full" />}
          <span aria-hidden style={order(i)} className="node relative size-3.5" />
          <span className="mt-3 px-1 text-[13px] leading-snug text-zinc-300 sm:text-sm">{s.label}</span>
        </li>
      ))}
    </ol>
  )
}

function Card({ project: p, onAsk }: { project: Project } & Ask) {
  const Icon = p.icon
  const followPointer = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`)
  }
  const link = 'btn min-h-11 px-4'
  return (
    <article id={p.id} onPointerMove={followPointer} className={`card flex flex-col ${p.wide ? 'lg:flex-row-reverse' : ''}`}>
      <div className={`relative flex items-center border-b border-white/8 bg-zinc-950/50 p-6 sm:p-8 ${p.wide ? 'lg:w-[42%] lg:shrink-0 lg:border-b-0 lg:border-l lg:p-12' : 'min-h-46'}`}>
        <Diagram project={p} />
      </div>
      <div className={`relative flex flex-1 flex-col p-6 sm:p-8 ${p.wide ? 'lg:p-12' : ''}`}>
        <h3 className={`font-semibold leading-tight ${p.wide ? 'text-2xl sm:text-4xl sm:leading-[1.1]' : 'text-xl sm:text-2xl sm:leading-tight'}`}>{p.name}</h3>
        <p className="mt-2.5 flex items-center gap-2.5 text-emerald-200"><Icon aria-hidden size={18} strokeWidth={1.8} className="shrink-0" />{p.kind}</p>
        <p className={`mt-5 leading-relaxed text-zinc-400 ${p.wide ? 'max-w-xl sm:text-lg sm:leading-relaxed' : ''}`}>{p.description}</p>
        <div className="mb-8 mt-6"><Tags items={p.stack} label={`${p.name} stack`} /></div>
        <div className="mt-auto flex flex-wrap gap-3">
          {p.live && <a href={p.live} target="_blank" rel="noreferrer" className={`${link} btn-primary`}><ExternalLink aria-hidden size={17} /> Open live app</a>}
          {p.github && <a href={p.github} target="_blank" rel="noreferrer" className={`${link} btn-quiet`}><GitBranch aria-hidden size={17} /> Source</a>}
          <a href="#contact" onClick={() => onAsk(p.name)} className={`${link} btn-quiet`} aria-label={`Ask for a walkthrough of ${p.name}`}>
            <MessageCircle aria-hidden size={17} /> Ask for a walkthrough
          </a>
        </div>
      </div>
    </article>
  )
}

export function Projects({ onAsk }: Ask) {
  return (
    <Section id="projects" title="Featured projects" intro="AI assistants, ERP systems and data tools, from backend to interface.">
      <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
        {projects.map((p) => (
          <Reveal key={p.id} className={p.wide ? 'md:col-span-2' : ''}><Card project={p} onAsk={onAsk} /></Reveal>
        ))}
      </div>
    </Section>
  )
}
