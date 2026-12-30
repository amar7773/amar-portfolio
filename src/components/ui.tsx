import { useEffect, useRef, type ReactNode } from 'react'

/** Fades its children in the first time they scroll into view. */
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        // Also show anything already scrolled past, e.g. after jumping to a link.
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          el.classList.add('shown')
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-7xl px-5 py-18 sm:px-8 sm:py-28">
      <Reveal className="mb-12 sm:mb-16">
        <h2 id={`${id}-title`} className="text-4xl font-semibold leading-[1.05] sm:text-6xl">{title}</h2>
        {intro && <p className="mt-5 max-w-2xl text-lg text-zinc-400 sm:text-xl">{intro}</p>}
      </Reveal>
      {children}
    </section>
  )
}

export function Tags({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((t) => <li key={t} className="tag">{t}</li>)}
    </ul>
  )
}
