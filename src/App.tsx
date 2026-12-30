import { useCallback, useEffect, useRef, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Archive } from './components/Archive'
import { Skills } from './components/Skills'
import { Contact } from './components/Contact'
import { WorkSearch } from './components/WorkSearch'

export default function App() {
  // The project preselected in the contact form when a visitor asks about it.
  const [topic, setTopic] = useState('')
  const [searching, setSearching] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)

  const openSearch = useCallback(() => {
    setSearching(true)
    if (!dialog.current?.open) dialog.current?.showModal()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (dialog.current?.open) dialog.current.close()
        else openSearch()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openSearch])

  return (
    <>
      <a href="#main" className="btn btn-primary fixed left-4 top-3 z-60 -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Navbar onSearch={openSearch} />
      <main id="main">
        <Hero onSearch={openSearch} />
        <Experience />
        <Projects onAsk={setTopic} />
        <Archive />
        <Skills />
        <Contact topic={topic} onTopic={setTopic} />
      </main>
      <dialog
        ref={dialog}
        aria-label="Search this portfolio"
        className="command mx-auto mt-[12vh] w-[min(42rem,calc(100vw-2rem))] max-w-none bg-transparent p-0 text-inherit"
        onClose={() => setSearching(false)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        {searching && <WorkSearch id="command" autoFocus suggestions onPick={() => dialog.current?.close()} />}
      </dialog>
    </>
  )
}
