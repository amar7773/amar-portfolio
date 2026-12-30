import { useEffect, useRef, type KeyboardEvent } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { projects } from '../data/site'

export const picture = (id: string, small = false) =>
  `${import.meta.env.BASE_URL}images/projects/${id}${small ? '-960' : ''}.webp`

type Props = { index: number | null; onChange: (index: number | null) => void }

/** Enlarged project pictures. Closes with Esc, the X or a click outside; arrow keys change project. */
export function Lightbox({ index, onChange }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const open = index !== null

  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal()
    if (!open) dialog.current?.close()
  }, [open])

  const step = (by: number) => index !== null && onChange((index + by + projects.length) % projects.length)
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  const p = index === null ? null : projects[index]
  const button = 'grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg border border-white/12 bg-zinc-900 text-zinc-200 transition-colors hover:border-white/30 hover:text-white'

  return (
    <dialog
      ref={dialog}
      aria-label={p ? `${p.name} preview` : undefined}
      // Wide, but never so tall that the caption leaves the screen.
      className="lightbox m-auto w-[min(92rem,calc(100vw-2rem),calc((100dvh-13rem)*16/9))] min-w-[min(20rem,calc(100vw-2rem))] max-w-none bg-transparent p-0 text-inherit"
      onClose={() => onChange(null)}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
      onKeyDown={onKeyDown}
    >
      {p && (
        <figure>
          <div className="mb-4 flex items-center gap-2">
            <h3 className="mr-auto min-w-0 font-semibold leading-tight sm:text-xl">{p.name}</h3>
            <button type="button" aria-label="Previous project" className={button} onClick={() => step(-1)}><ChevronLeft aria-hidden size={20} /></button>
            <button type="button" aria-label="Next project" className={button} onClick={() => step(1)}><ChevronRight aria-hidden size={20} /></button>
            <button type="button" aria-label="Close preview" className={button} onClick={() => onChange(null)}><X aria-hidden size={20} /></button>
          </div>
          {/* On phones the picture is wider than the screen, so its text stays readable: swipe to look around. */}
          <div className="overflow-x-auto overscroll-x-contain rounded-xl border border-white/12 bg-zinc-900 shadow-2xl shadow-black" tabIndex={-1}>
            <img
              key={p.id}
              src={picture(p.id)}
              alt={p.preview.alt}
              width={p.preview.width}
              height={p.preview.height}
              className="aspect-video h-auto w-full object-cover max-sm:w-[190vw] max-sm:max-w-none"
            />
          </div>
          <p className="mt-3 text-sm text-zinc-500 sm:hidden">Swipe the picture to see the rest.</p>
          <figcaption className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-zinc-400">
            <span className="text-zinc-200">
              {(p.flow ?? p.modules ?? []).map((s, i) => (
                <span key={s}>{i > 0 && (p.flow ? <ChevronRight aria-label="then" size={15} className="mx-1 inline text-emerald-300" /> : ', ')}{s}</span>
              ))}
            </span>
            {p.preview.mockup && <span className="sm:ml-auto">Illustrative mockup with sample data, not a live screen.</span>}
          </figcaption>
        </figure>
      )}
    </dialog>
  )
}
