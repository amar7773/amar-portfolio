import { useEffect, useRef, useState } from 'react'
import { Menu, Search, X } from 'lucide-react'
import { nav, site } from '../data/site'
import { shortcut } from '../lib/go'

export function Navbar({ onSearch }: { onSearch: () => void }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('about')
  const [pill, setPill] = useState({ left: 0, width: 0 })
  const list = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // The section crossing a line 40% down the screen is the current one.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -59% 0px' },
    )
    nav.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  // Slide the highlight under the current link. Re-measured when the bar changes size or fonts load.
  useEffect(() => {
    const el = list.current
    if (!el) return
    const measure = () => {
      const a = el.querySelector<HTMLElement>('[aria-current]')
      if (a) setPill({ left: a.offsetLeft, width: a.offsetWidth })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [active])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-zinc-950/75 backdrop-blur-xl">
      <nav aria-label="Main" className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#about" onClick={() => setOpen(false)} className="text-lg font-bold text-zinc-50 [font-stretch:115%]">{site.brand}</a>

        <div ref={list} className="relative hidden items-center lg:flex">
          <span
            aria-hidden
            className="absolute inset-y-0 rounded-full border border-white/10 bg-white/8 transition-[left,width] duration-300 ease-out"
            style={pill}
          />
          {nav.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              className={`relative rounded-full px-4 py-2 transition-colors hover:text-zinc-50 ${active === id ? 'text-zinc-50' : 'text-zinc-400'}`}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onSearch}
            aria-label="Search this portfolio"
            className="flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-white/10 text-zinc-400 transition-colors hover:border-white/20 hover:text-zinc-100 sm:px-3"
          >
            <Search aria-hidden size={17} />
            <kbd className="kbd hidden font-sans sm:block">{shortcut}</kbd>
          </button>
          <a href="#contact" className="btn btn-primary hidden min-h-11 px-5 sm:inline-flex">Hire Me</a>
          <button
            type="button"
            className="-mr-2 grid size-11 cursor-pointer place-items-center rounded-lg text-zinc-100 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full flex flex-col border-b border-white/10 bg-zinc-950 px-5 pb-6 pt-3 sm:px-8 lg:hidden">
          {nav.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={`py-3.5 text-lg ${active === id ? 'text-emerald-300' : 'text-zinc-200'}`}>{label}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary mt-3">Hire Me</a>
        </div>
      )}
    </header>
  )
}
