import type { CSSProperties } from 'react'
import { ArrowDown, Search } from 'lucide-react'
import { projects, site } from '../data/site'
import { go, shortcut } from '../lib/go'
import { picture } from './Lightbox'
import { Portrait } from './Portrait'

const order = (i: number) => ({ '--i': i }) as CSSProperties

/** The three projects on the hero stage, by id: left, right, then the middle one in front. */
const stage = [
  { id: 'avtar-hr', place: 'screen-left left-0 top-0 w-[56%] absolute' },
  { id: 'erp-suite', place: 'screen-right right-0 top-0 w-[56%] absolute' },
  { id: 'lipsora', place: 'screen-mid relative mx-auto w-[84%] sm:w-[64%]' },
]

function Stage() {
  return (
    <div className="stage mx-auto mt-14 max-w-7xl px-3 sm:mt-16 sm:px-8">
      <div className="stage-floor relative">
        {stage.map(({ id, place }) => {
          const p = projects.find((x) => x.id === id)
          if (!p) return null
          return (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => { e.preventDefault(); go(id) }}
              aria-label={`See ${p.name}`}
              className={`screen block overflow-hidden rounded-lg border border-white/15 bg-zinc-900 shadow-[0_50px_100px_-20px_rgb(0_0_0/0.9)] sm:rounded-2xl ${place}`}
            >
              <img
                src={picture(id, true)}
                srcSet={`${picture(id, true)} 960w, ${picture(id)} ${p.preview.width}w`}
                sizes="(min-width: 1280px) 780px, 84vw"
                alt=""
                width={p.preview.width}
                height={p.preview.height}
                className="block aspect-video h-auto w-full object-cover"
              />
            </a>
          )
        })}
      </div>
    </div>
  )
}

export function Hero({ onSearch }: { onSearch: () => void }) {
  return (
    <section id="about" className="relative overflow-x-clip">
      <div aria-hidden className="ambient absolute inset-x-0 -top-18 bottom-0" />
      <div aria-hidden className="grid-lines absolute inset-x-0 -top-18 bottom-0" />
      <div className="relative pb-6 pt-10 sm:pt-14">
        <div className="mx-auto flex max-w-7xl flex-col items-center px-5 text-center sm:px-8">
          <div className="rise flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
            <Portrait />
            <p className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/8 px-4 py-1.5 text-sm font-medium text-emerald-200">
              <span aria-hidden className="size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_var(--color-emerald-400)]" />
              {site.badge}
            </p>
          </div>
          <h1 style={order(1)} className="rise mt-7 text-[2.75rem] font-semibold leading-none sm:text-7xl lg:whitespace-nowrap lg:text-[min(6.3vw,5.25rem)]">{site.headline}</h1>
          <p style={order(2)} className="rise mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300 sm:text-xl sm:leading-relaxed">{site.subheadline}</p>
          <div style={order(3)} className="rise mt-8 flex w-full flex-wrap justify-center gap-3">
            <a href="#projects" className="btn btn-primary">View My Work <ArrowDown aria-hidden size={18} /></a>
            <a href="#contact" className="btn btn-quiet">Contact Me</a>
            <button type="button" onClick={onSearch} className="glass flex h-12 w-full max-w-88 cursor-pointer whitespace-nowrap items-center gap-3 rounded-lg px-4 text-zinc-300 transition-colors hover:border-cyan-300/50 hover:text-zinc-50 sm:w-88">
              <Search aria-hidden size={18} className="text-cyan-300" />
              What are you looking to build?
              <kbd className="kbd ml-auto hidden font-sans sm:block">{shortcut}</kbd>
            </button>
          </div>
        </div>
        <div style={order(5)} className="rise"><Stage /></div>
        <ul className="mx-auto mt-14 grid max-w-7xl gap-y-3 px-5 text-center text-lg font-medium text-zinc-100 sm:mt-24 sm:grid-cols-3 sm:divide-x sm:divide-white/12 sm:px-8 lg:text-xl">
          {site.metrics.map((m) => <li key={m} className="px-3 sm:py-2">{m}</li>)}
        </ul>
      </div>
    </section>
  )
}
