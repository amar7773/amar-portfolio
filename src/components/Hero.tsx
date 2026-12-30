import type { CSSProperties } from 'react'
import { ArrowDown } from 'lucide-react'
import { site } from '../data/site'
import { Portrait } from './Portrait'
import { WorkSearch } from './WorkSearch'

const order = (i: number) => ({ '--i': i }) as CSSProperties

export function Hero() {
  return (
    <section id="about" className="relative">
      <div aria-hidden className="ambient absolute inset-x-0 -top-18 bottom-0" />
      <div aria-hidden className="grid-lines absolute inset-x-0 -top-18 bottom-0" />
      <div className="relative mx-auto max-w-6xl px-5 pb-8 pt-10 sm:px-8 sm:pt-12">
        <div className="mx-auto flex flex-col items-center text-center">
          <Portrait />
          <p className="rise mt-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/8 px-4 py-1.5 text-sm font-medium text-emerald-200">
            <span aria-hidden className="size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_var(--color-emerald-400)]" />
            {site.badge}
          </p>
          <h1 style={order(1)} className="rise mt-5 text-[2.6rem] font-semibold leading-[1.04] sm:text-6xl lg:whitespace-nowrap lg:text-[4rem]">{site.headline}</h1>
          <p style={order(2)} className="rise mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl sm:leading-relaxed">{site.subheadline}</p>
          <div style={order(3)} className="rise mt-8 flex flex-wrap justify-center gap-3">
            <a href="#projects" className="btn btn-primary">View My Work <ArrowDown aria-hidden size={18} /></a>
            <a href="#contact" className="btn btn-quiet">Contact Me</a>
          </div>
        </div>
        <div style={order(4)} className="rise mx-auto mt-12 max-w-3xl">
          <WorkSearch id="hero" suggestions />
        </div>
        <ul className="mx-auto mt-14 grid max-w-3xl gap-y-3 text-center font-medium text-zinc-200 sm:grid-cols-3 sm:divide-x sm:divide-white/10">
          {site.metrics.map((m) => <li key={m} className="px-3 sm:py-1">{m}</li>)}
        </ul>
      </div>
    </section>
  )
}
