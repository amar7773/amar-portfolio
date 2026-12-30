/** Scrolls to a section or project, and briefly lights up a project card. */
export function go(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ block: 'start' })
  history.replaceState(null, '', `#${id}`)
  // Project ids sit on a marker just before the card, because the card itself is sticky.
  const card = el.nextElementSibling
  if (card?.classList.contains('card')) {
    card.classList.remove('flash')
    void (card as HTMLElement).offsetWidth // restarts the animation
    card.classList.add('flash')
  }
}

const isMac = /Mac|iPhone|iPad/.test(navigator.userAgent)
export const shortcut = isMac ? '⌘K' : 'Ctrl K'
