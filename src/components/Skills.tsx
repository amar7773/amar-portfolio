import { useState } from 'react'
import { ArrowUpRight, FlaskConical, Globe } from 'lucide-react'
import { skills } from '../data/site'
import { go } from '../lib/go'
import { proofOf } from '../lib/proof'
import { picture } from './Lightbox'
import { Reveal, Section } from './ui'

function ProofPanel({ skill, className }: { skill: string; className: string }) {
  const proof = proofOf(skill)
  return (
    <div aria-live="polite" className={`glass rounded-2xl p-4 sm:p-6 ${className}`}>
      <p className="px-2 text-2xl font-semibold text-zinc-50 [font-stretch:112%] sm:text-3xl">{skill}</p>
      <p className="mt-1 px-2 text-zinc-400">Used in {proof.length} {proof.length === 1 ? 'project' : 'projects'}</p>
      <ul className="mt-4">
        {proof.map((p) => (
          <li key={p.name}>
            <a
              href={p.url ?? `#${p.target}`}
              {...(p.url && { target: '_blank', rel: 'noreferrer' })}
              onClick={(e) => { if (p.target) { e.preventDefault(); go(p.target) } }}
              className="group flex items-center gap-4 rounded-xl p-2 transition-colors hover:bg-white/6"
            >
              {p.image
                ? <img src={picture(p.image, true)} alt="" width={96} height={54} loading="lazy" className="aspect-video w-20 shrink-0 rounded-md border border-white/12 object-cover sm:w-24" />
                : <span className="grid aspect-video w-20 shrink-0 place-items-center rounded-md border border-white/12 bg-zinc-950 text-cyan-300 sm:w-24">{p.url ? <Globe aria-hidden size={20} /> : <FlaskConical aria-hidden size={20} />}</span>}
              <span className="min-w-0">
                <span className="block font-medium leading-snug text-zinc-100">{p.name}</span>
                <span className="block truncate text-sm text-zinc-400">{p.note}</span>
              </span>
              <ArrowUpRight aria-hidden size={18} className="ml-auto shrink-0 text-zinc-600 transition-colors group-hover:text-emerald-300" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Skills() {
  const [picked, setPicked] = useState('RAG')
  return (
    <Section id="skills" title="Technical skills" intro="Pick a highlighted skill to see where I used it.">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <div className="space-y-12">
          {skills.map(({ title, icon: Icon, items }) => (
            <Reveal key={title}>
              <h3 className="flex items-center gap-3 text-xl font-semibold sm:text-2xl"><Icon aria-hidden size={24} strokeWidth={1.6} className="shrink-0 text-emerald-300" />{title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {items.map((s) => (
                  <li key={s}>
                    {proofOf(s).length
                      ? <button
                          type="button"
                          aria-pressed={picked === s}
                          onClick={() => setPicked(s)}
                          className="min-h-11 cursor-pointer rounded-lg border border-white/16 bg-white/6 px-4 font-medium text-zinc-100 transition-colors hover:border-emerald-300/60 hover:bg-emerald-400/10 aria-pressed:border-emerald-400 aria-pressed:bg-emerald-400 aria-pressed:text-zinc-950"
                        >{s}</button>
                      : <span className="flex min-h-11 items-center rounded-lg border border-white/8 px-4 text-zinc-400">{s}</span>}
                  </li>
                ))}
              </ul>
              {/* On phones the answer opens right under the group that was tapped. */}
              {items.includes(picked) && <ProofPanel skill={picked} className="mt-6 lg:hidden" />}
            </Reveal>
          ))}
        </div>
        <ProofPanel skill={picked} className="sticky top-28 min-h-104 max-lg:hidden" />
      </div>
    </Section>
  )
}
