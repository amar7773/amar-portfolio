import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { FlaskConical, GitBranch, Mail, MessageCircle, Search, type LucideIcon } from 'lucide-react'
import { contact, links, projects, sampleSearches } from '../data/site'
import { go, shortcut } from '../lib/go'
import { whatsappLink } from '../lib/message'
import { search } from '../lib/search'

type Row = { key: string; name: string; note: string; icon: LucideIcon; target?: string; url?: string; score?: number }

const actions: Row[] = [
  { key: 'whatsapp', name: 'Message me on WhatsApp', note: contact.whatsappLabel, icon: MessageCircle, url: whatsappLink() },
  { key: 'contact', name: 'Start a project enquiry', note: 'Contact form', icon: Mail, target: 'contact' },
  { key: 'github', name: 'Browse my GitHub', note: links.github.replace('https://', ''), icon: GitBranch, url: links.github },
]
const allProjects: Row[] = projects.map((p) => ({ key: p.id, name: p.name, note: p.kind, icon: p.icon, target: p.id }))

type Props = { id: string; autoFocus?: boolean; suggestions?: boolean; onPick?: () => void }

/** The command palette. Used in the hero, and in the dialog that Ctrl/⌘ K opens. */
export function WorkSearch({ id, autoFocus, suggestions, onPick }: Props) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const listbox = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => { if (autoFocus) input.current?.focus() }, [autoFocus])

  const groups = useMemo(() => {
    if (!query.trim()) return [
      { title: 'Projects', rows: allProjects.slice(0, 3) },
      { title: 'Get in touch', rows: actions.slice(0, 2) },
    ]
    const hits = search(query, 4).map<Row>((h) => ({
      key: h.name,
      name: h.name,
      note: h.kind,
      icon: projects.find((p) => p.id === h.target)?.icon ?? FlaskConical,
      target: h.target,
      score: h.score,
    }))
    const words = query.toLowerCase().split(/\s+/).filter((w) => w.length > 2)
    const matching = actions.filter((a) => words.some((w) => a.name.toLowerCase().split(' ').some((n) => n.startsWith(w))))
    // Always leave a way forward, even when nothing matches.
    return [
      { title: 'Best matches', rows: hits },
      { title: 'Get in touch', rows: matching.length ? matching : hits.length < 4 ? [actions[1]] : [] },
    ].filter((g) => g.rows.length)
  }, [query])
  const rows = groups.flatMap((g) => g.rows)

  const change = (q: string) => { setQuery(q); setActive(0) }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const next = (active + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length
      setActive(next)
      const list = listbox.current
      const el = list?.querySelectorAll<HTMLElement>('[role=option]')[next]
      // Scroll only the list, never the page.
      if (list && el) {
        const top = el.offsetTop - 40
        if (top < list.scrollTop) list.scrollTop = top
        else if (el.offsetTop + el.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = el.offsetTop + el.offsetHeight - list.clientHeight + 8
      }
    } else if (e.key === 'Enter') {
      e.preventDefault()
      listbox.current?.querySelectorAll<HTMLElement>('[role=option]')[active]?.click()
    }
  }

  let index = -1
  return (
    <div>
      <div className="glass overflow-hidden rounded-2xl shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9),0_0_80px_-30px_rgb(34_211_238/0.35)]">
        <div className="flex items-center gap-3.5 border-b border-white/10 px-5">
          <Search aria-hidden size={20} className="shrink-0 text-cyan-300" />
          <input
            ref={input}
            type="text"
            role="combobox"
            aria-label="Search my work"
            aria-expanded="true"
            aria-controls={`${id}-results`}
            aria-activedescendant={rows.length ? `${id}-row-${active}` : undefined}
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => change(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="What are you looking to build?"
            className="h-16 min-w-0 flex-1 bg-transparent text-lg text-zinc-50 outline-none placeholder:text-zinc-500"
          />
          <kbd className="kbd hidden shrink-0 font-sans sm:block">{onPick ? 'Esc' : shortcut}</kbd>
        </div>

        {/* Fixed height, so nothing below moves while typing. */}
        <div ref={listbox} id={`${id}-results`} role="listbox" aria-label="Results" className="relative h-87 overflow-y-auto overscroll-contain p-2 text-left">
          {groups.map((g) => (
            <div key={g.title} role="group" aria-label={g.title}>
              <p aria-hidden className="px-3 pb-1.5 pt-2.5 text-sm text-zinc-500">{g.title}</p>
              {g.rows.map((r) => {
                const i = ++index
                const Icon = r.icon
                const on = i === active
                return (
                  <a
                    key={r.key}
                    id={`${id}-row-${i}`}
                    role="option"
                    aria-selected={on}
                    tabIndex={-1}
                    href={r.url ?? `#${r.target}`}
                    {...(r.url && { target: '_blank', rel: 'noreferrer' })}
                    onPointerMove={() => !on && setActive(i)}
                    onClick={(e) => {
                      onPick?.()
                      if (r.target) { e.preventDefault(); go(r.target) }
                    }}
                    className={`flex min-h-13 items-center gap-3.5 rounded-lg px-3 ${on ? 'bg-white/8' : ''}`}
                  >
                    <Icon aria-hidden size={19} strokeWidth={1.7} className={`shrink-0 ${on ? 'text-emerald-300' : 'text-zinc-500'}`} />
                    <span className={`min-w-0 truncate font-medium ${on ? 'text-zinc-50' : 'text-zinc-200'}`}>{r.name}</span>
                    <span className="ml-auto hidden shrink-0 text-sm text-zinc-500 sm:block">{r.note}</span>
                    {r.score !== undefined && (
                      <span aria-label={`Match score ${r.score.toFixed(2)}`} role="img" className="ml-auto h-1 w-12 shrink-0 rounded-full bg-white/10 sm:ml-1">
                        <span className="block h-full rounded-full bg-cyan-400 transition-[width] duration-300" style={{ width: `${Math.max(8, Math.min(1, r.score * 2) * 100)}%` }} />
                      </span>
                    )}
                  </a>
                )
              })}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-3 text-sm text-zinc-500">
          <span>Ranked in your browser with TF-IDF</span>
          <span className="hidden items-center gap-4 sm:flex">
            <span><kbd className="kbd font-sans">↑</kbd> <kbd className="kbd font-sans">↓</kbd> to move</span>
            <span><kbd className="kbd font-sans">Enter</kbd> to open</span>
          </span>
        </div>
      </div>

      {suggestions && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {sampleSearches.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={query === s}
              onClick={() => change(query === s ? '' : s)}
              className="min-h-10 cursor-pointer rounded-full border border-white/10 bg-white/3 px-4 text-sm text-zinc-300 transition-colors hover:border-white/25 hover:text-zinc-50 aria-pressed:border-cyan-400/50 aria-pressed:bg-cyan-400/10 aria-pressed:text-cyan-200"
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
