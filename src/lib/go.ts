/** Scrolls to a section or project, and briefly lights up a project card. */
export function go(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ block: 'start' })
  history.replaceState(null, '', `#${id}`)
  if (el.classList.contains('card')) {
    el.classList.remove('flash')
    void el.offsetWidth // restarts the animation
    el.classList.add('flash')
  }
}

const isMac = /Mac|iPhone|iPad/.test(navigator.userAgent)
export const shortcut = isMac ? '⌘K' : 'Ctrl K'
