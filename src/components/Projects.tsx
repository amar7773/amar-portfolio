import { useState, type CSSProperties, type FocusEvent, type PointerEvent } from 'react'
import { ChevronRight, ExternalLink, GitBranch, Lock, Maximize2, MessageCircle } from 'lucide-react'
import { projects, type Project } from '../data/site'
import { Lightbox, picture } from './Lightbox'
import { Section, Tags } from './ui'

type CardProps = { project: Project; index: number; onAsk: (project: string) => void; onEnlarge: () => void }

function Preview({ project: { id, name, preview }, onEnlarge }: Pick<CardProps, 'project' | 'onEnlarge'>) {
  return (
    <button
      type="button"
      onClick={onEnlarge}
      aria-label={`Enlarge the ${name} preview`}
      className="group/preview relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/15 bg-zinc-900 text-left shadow-[0_40px_80px_-24px_rgb(0_0_0/0.9)] transition-transform duration-500 ease-out hover:-translate-y-1.5"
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
      <img
        src={picture(id, true)}
        srcSet={`${picture(id, true)} 960w, ${picture(id)} ${preview.width}w`}
        sizes="(min-width: 1024px) 660px, 92vw"
        alt={preview.alt}
        width={preview.width}
        height={preview.height}
        loading="lazy"
        decoding="async"
        className="block aspect-video h-auto w-full object-cover"
      />
      <span aria-hidden className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-lg border border-white/15 bg-zinc-950/80 text-zinc-100 backdrop-blur transition group-hover/preview:bg-emerald-400 group-hover/preview:text-zinc-950 group-hover/preview:opacity-100 group-focus-visible/preview:opacity-100 [@media(hover:hover)]:opacity-0">
        <Maximize2 size={17} />
      </span>
    </button>
  )
}

function Card({ project: p, index, onAsk, onEnlarge }: CardProps) {
  const Icon = p.icon
  const steps = p.flow ?? p.modules ?? []
  const followPointer = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`)
  }
  // A stacked card can be covered by later ones, so bring it back when a keyboard user tabs into it.
  const uncover = (e: FocusEvent<HTMLElement>) => {
    if (e.target.matches(':focus-visible')) document.getElementById(p.id)?.scrollIntoView()
  }
  const link = 'btn min-h-11 px-4'
  return (
    <>
      <span id={p.id} className="block" />
      <article
        aria-label={p.name}
        onPointerMove={followPointer}
        onFocusCapture={uncover}
        style={{ '--i': index } as CSSProperties}
        className="card mb-6 grid grid-cols-1 last:mb-0 lg:mb-12 lg:min-h-136 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]"
      >
        <div className="relative flex flex-col p-6 sm:p-10 max-lg:order-2">
          <p className="flex items-center gap-2.5 text-emerald-200"><Icon aria-hidden size={18} strokeWidth={1.8} className="shrink-0" />{p.kind}</p>
          <h3 className="mt-3 text-[1.7rem] font-semibold leading-[1.1] sm:text-4xl sm:leading-[1.08]">{p.name}</h3>
          <p className="mt-5 leading-relaxed text-zinc-300">{p.description}</p>
          <p className="mt-5 text-[15px] leading-relaxed text-zinc-400">
            {steps.map((s, i) => (
              <span key={s}>{i > 0 && (p.flow ? <ChevronRight aria-label="then" size={14} className="mx-1 inline text-emerald-300" /> : ', ')}{s}</span>
            ))}
          </p>
          <div className="mb-8 mt-6"><Tags items={p.stack} label={`${p.name} stack`} /></div>
          <div className="mt-auto flex flex-wrap gap-3">
            {p.live && <a href={p.live} target="_blank" rel="noreferrer" className={`${link} btn-primary`}><ExternalLink aria-hidden size={17} /> Visit live site</a>}
            {p.github && <a href={p.github} target="_blank" rel="noreferrer" className={`${link} btn-quiet`}><GitBranch aria-hidden size={17} /> Source</a>}
            <a href="#contact" onClick={() => onAsk(p.name)} className={`${link} btn-quiet`} aria-label={`Ask for a walkthrough of ${p.name}`}>
              <MessageCircle aria-hidden size={17} /> Ask for a walkthrough
            </a>
          </div>
        </div>
        <div
          className="relative flex items-center p-4 sm:p-8 lg:p-10"
          style={{ background: `radial-gradient(90% 90% at 70% 40%, color-mix(in srgb, ${p.glow} 42%, transparent), transparent 75%)` }}
        >
          <Preview project={p} onEnlarge={onEnlarge} />
        </div>
      </article>
    </>
  )
}

export function Projects({ onAsk }: { onAsk: (project: string) => void }) {
  const [enlarged, setEnlarged] = useState<number | null>(null)
  return (
    <Section id="projects" title="Featured projects" intro="AI assistants, ERP systems and data tools, from backend to interface.">
      <div>
        {projects.map((p, i) => <Card key={p.id} project={p} index={i} onAsk={onAsk} onEnlarge={() => setEnlarged(i)} />)}
      </div>
      <Lightbox index={enlarged} onChange={setEnlarged} />
    </Section>
  )
}
