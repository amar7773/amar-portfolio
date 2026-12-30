import { useState, type PointerEvent } from 'react'
import { ExternalLink, GitBranch, Lock, Maximize2, MessageCircle } from 'lucide-react'
import { projects, type Project } from '../data/site'
import { Lightbox, picture } from './Lightbox'
import { Reveal, Section, Tags } from './ui'

type CardProps = { project: Project; onAsk: (project: string) => void; onEnlarge: () => void }

function Preview({ project: { id, name, preview, wide }, onEnlarge }: Omit<CardProps, 'onAsk'>) {
  return (
    <button
      type="button"
      onClick={onEnlarge}
      aria-label={`Enlarge the ${name} preview`}
      className={`group/preview relative block w-full cursor-zoom-in overflow-hidden bg-zinc-900 text-left -outline-offset-4! ${wide ? 'border-b border-white/10 lg:rounded-xl lg:border lg:shadow-2xl lg:shadow-black/60' : 'border-b border-white/10'}`}
    >
      {preview.address && (
        <span className="flex h-9 items-center gap-1.5 border-b border-white/10 bg-zinc-900 px-3.5">
          <span aria-hidden className="size-2.5 rounded-full bg-white/18" />
          <span aria-hidden className="size-2.5 rounded-full bg-white/18" />
          <span aria-hidden className="size-2.5 rounded-full bg-white/18" />
          <span className="mx-auto flex items-center gap-1.5 rounded-md bg-white/6 px-4 py-0.5 text-[13px] text-zinc-300"><Lock aria-hidden size={11} />{preview.address}</span>
          <span aria-hidden className="w-9" />
        </span>
      )}
      <span className="block overflow-hidden">
        <img
          src={picture(id, true)}
          srcSet={`${picture(id, true)} 960w, ${picture(id)} ${preview.width}w`}
          sizes={wide ? '(min-width: 1024px) 600px, 100vw' : '(min-width: 768px) 50vw, 100vw'}
          alt={preview.alt}
          width={preview.width}
          height={preview.height}
          loading="lazy"
          decoding="async"
          className="block aspect-video h-auto w-full object-cover transition-transform duration-500 group-hover/preview:scale-[1.025]"
        />
      </span>
      <span aria-hidden className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-lg border border-white/15 bg-zinc-950/80 text-zinc-100 backdrop-blur transition group-hover/preview:bg-emerald-400 group-hover/preview:text-zinc-950 group-hover/preview:opacity-100 group-focus-visible/preview:opacity-100 [@media(hover:hover)]:opacity-0">
        <Maximize2 size={17} />
      </span>
    </button>
  )
}

function Card({ project: p, onAsk, onEnlarge }: CardProps) {
  const Icon = p.icon
  const followPointer = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`)
  }
  const link = 'btn min-h-11 px-4'
  return (
    <article id={p.id} onPointerMove={followPointer} className={`card flex flex-col ${p.wide ? 'lg:flex-row-reverse lg:items-center' : ''}`}>
      <div className={`relative ${p.wide ? 'lg:w-[56%] lg:shrink-0 lg:py-10 lg:pr-10' : ''}`}>
        <Preview project={p} onEnlarge={onEnlarge} />
      </div>
      <div className={`relative flex flex-1 flex-col p-6 sm:p-8 ${p.wide ? 'lg:p-10' : ''}`}>
        <h3 className={`font-semibold leading-tight ${p.wide ? 'text-2xl sm:text-3xl sm:leading-[1.12]' : 'text-xl sm:text-2xl sm:leading-tight'}`}>{p.name}</h3>
        <p className="mt-2.5 flex items-center gap-2.5 text-emerald-200"><Icon aria-hidden size={18} strokeWidth={1.8} className="shrink-0" />{p.kind}</p>
        <p className="mt-5 leading-relaxed text-zinc-400">{p.description}</p>
        <div className="mb-8 mt-6"><Tags items={p.stack} label={`${p.name} stack`} /></div>
        <div className="mt-auto flex flex-wrap gap-3">
          {p.live && <a href={p.live} target="_blank" rel="noreferrer" className={`${link} btn-primary`}><ExternalLink aria-hidden size={17} /> Visit live site</a>}
          {p.github && <a href={p.github} target="_blank" rel="noreferrer" className={`${link} btn-quiet`}><GitBranch aria-hidden size={17} /> Source</a>}
          <a href="#contact" onClick={() => onAsk(p.name)} className={`${link} btn-quiet`} aria-label={`Ask for a walkthrough of ${p.name}`}>
            <MessageCircle aria-hidden size={17} /> Ask for a walkthrough
          </a>
        </div>
      </div>
    </article>
  )
}

export function Projects({ onAsk }: { onAsk: (project: string) => void }) {
  const [enlarged, setEnlarged] = useState<number | null>(null)
  return (
    <Section id="projects" title="Featured projects" intro="AI assistants, ERP systems and data tools, from backend to interface.">
      <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
        {projects.map((p, i) => (
          <Reveal key={p.id} className={p.wide ? 'md:col-span-2' : ''}><Card project={p} onAsk={onAsk} onEnlarge={() => setEnlarged(i)} /></Reveal>
        ))}
      </div>
      <Lightbox index={enlarged} onChange={setEnlarged} />
    </Section>
  )
}
