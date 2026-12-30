import { useEffect, useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, ChevronDown, Copy, FileDown, Mail, MessageCircle } from 'lucide-react'
import { contact, projects, site, socials } from '../data/site'
import { emailEnquiry, whatsappEnquiry, whatsappLink } from '../lib/message'
import { Reveal } from './ui'

const empty = { name: '', email: '', message: '' }
const KEY = 'contact-draft'

/** Keeps an unsent message if the visitor reloads the page. */
function loadDraft(): typeof empty {
  try {
    return { ...empty, ...JSON.parse(sessionStorage.getItem(KEY) ?? '{}') }
  } catch {
    return empty
  }
}

type Props = { topic: string; onTopic: (project: string) => void }

export function Contact({ topic, onTopic }: Props) {
  const [form, setForm] = useState(loadDraft)
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    try { sessionStorage.setItem(KEY, JSON.stringify(form)) } catch { /* storage is optional */ }
  }, [form])

  const set = (key: keyof typeof empty) => (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value })

  // Both buttons submit, so the browser checks the required fields first.
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const by = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value
    const enquiry = { ...form, project: topic }
    if (by === 'email') {
      window.location.href = emailEnquiry(enquiry)
      setStatus(`Your email app should open with the message filled in. If it does not, write to ${contact.email}.`)
    } else {
      window.open(whatsappEnquiry(enquiry), '_blank', 'noopener')
      setStatus('WhatsApp should open with the message filled in. Press send there to deliver it.')
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* the address is on screen, so it can still be copied by hand */ }
  }

  const label = 'mb-2 block font-medium text-zinc-200'
  const direct = 'group flex min-h-18 items-center gap-4 px-5 py-3 transition-colors hover:bg-white/4'

  return (
    <>
      <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-7xl px-3 py-18 sm:px-8 sm:py-28">
        <div className="finale relative overflow-hidden rounded-3xl border border-white/12 px-5 py-12 sm:rounded-[2.5rem] sm:p-12 lg:p-16">
          <Reveal className="mb-12 sm:mb-16">
            <h2 id="contact-title" className="text-[2.75rem] font-semibold leading-[0.98] sm:text-7xl lg:text-[6.5rem]">Let's build something</h2>
            <p className="mt-6 max-w-2xl text-lg text-zinc-300 sm:text-xl">{site.pitch}</p>
          </Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
            <Reveal>
              <div className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/40">
                <a href={whatsappLink("Hi Amar, I saw your portfolio and I'd like to talk about a project.")} target="_blank" rel="noreferrer" className={direct}>
                  <MessageCircle aria-hidden size={22} strokeWidth={1.7} className="shrink-0 text-emerald-300" />
                  <span><span className="block font-semibold text-zinc-50">Chat on WhatsApp</span><span className="text-[15px] text-zinc-400">{contact.whatsappLabel}</span></span>
                  <ArrowUpRight aria-hidden size={18} className="ml-auto shrink-0 text-zinc-500 group-hover:text-emerald-300" />
                </a>
                <div className="flex items-center pr-3">
                <a href={`mailto:${contact.email}`} className={`${direct} min-w-0 flex-1`}>
                  <Mail aria-hidden size={22} strokeWidth={1.7} className="shrink-0 text-emerald-300" />
                  <span className="min-w-0"><span className="block font-semibold text-zinc-50">Email</span><span className="block text-[15px] text-zinc-400 [overflow-wrap:anywhere]">{contact.email}</span></span>
                </a>
                <button type="button" onClick={copyEmail} aria-label={copied ? 'Email address copied' : 'Copy email address'} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg text-zinc-400 transition-colors hover:bg-white/8 hover:text-zinc-50">
                  {copied ? <Check aria-hidden size={18} className="text-emerald-300" /> : <Copy aria-hidden size={18} />}
                </button>
                </div>
              </div>
              <ul className="mt-5 flex flex-wrap gap-3">
                {socials.map(({ label: name, icon: Icon, url }) => (
                  <li key={name}><a href={url} target="_blank" rel="noreferrer" className="btn btn-quiet px-4"><Icon aria-hidden size={18} strokeWidth={1.8} className="text-zinc-400" />{name}</a></li>
                ))}
                {__HAS_RESUME__ && (
                  <li><a href={`${import.meta.env.BASE_URL}resume.pdf`} download="Amar-Singh-Rathore-Resume.pdf" className="btn btn-primary px-4"><FileDown aria-hidden size={18} /> Download resume</a></li>
                )}
              </ul>
              <p className="mt-8 text-zinc-400">{site.location}</p>
            </Reveal>

            <Reveal>
              <form onSubmit={submit} className="glass rounded-2xl p-6 sm:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={label}>Name</label>
                    <input id="name" name="name" required autoComplete="name" className="field" value={form.name} onChange={set('name')} />
                  </div>
                  <div>
                    <label htmlFor="email" className={label}>Email</label>
                    <input id="email" name="email" type="email" required autoComplete="email" className="field" value={form.email} onChange={set('email')} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="project" className={label}>What is this about?</label>
                    <div className="relative">
                      <select id="project" name="project" className="field appearance-none truncate pr-11" value={topic} onChange={(e) => onTopic(e.target.value)}>
                        <option value="" className="bg-zinc-900">A new project or role</option>
                        {projects.map((p) => <option key={p.id} value={p.name} className="bg-zinc-900">{p.name}</option>)}
                      </select>
                      <ChevronDown aria-hidden size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className={label}>Project details</label>
                    <textarea id="message" name="message" required rows={5} className="field resize-y" value={form.message} onChange={set('message')} />
                  </div>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <button type="submit" value="whatsapp" className="btn btn-primary px-4"><MessageCircle aria-hidden size={18} /> Send on WhatsApp</button>
                  <button type="submit" value="email" className="btn btn-quiet px-4"><Mail aria-hidden size={18} /> Send by email</button>
                </div>
                <p role="status" className={status ? 'mt-5 text-zinc-300' : ''}>{status}</p>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
      <footer className="overflow-hidden border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 pt-10 text-zinc-400 sm:px-8">{site.footer}</p>
        <p aria-hidden className="wordmark select-none text-center font-bold">{site.brand}</p>
      </footer>
    </>
  )
}
