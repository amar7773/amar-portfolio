import { useEffect, useState, type FormEvent } from 'react'
import { ArrowUpRight, ChevronDown, Mail, MessageCircle } from 'lucide-react'
import { contact, projects, site, socials } from '../data/site'
import { emailEnquiry, whatsappEnquiry, whatsappLink } from '../lib/message'
import { Reveal, Section } from './ui'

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

  const label = 'mb-2 block font-medium text-zinc-200'
  const direct = 'group flex min-h-18 items-center gap-4 px-5 transition-colors hover:bg-white/4'

  return (
    <div className="relative">
      <div aria-hidden className="ambient-end absolute inset-0" />
      <div className="relative">
        <Section id="contact" title="Let's build something" intro={site.pitch}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
            <Reveal>
              <div className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/40">
                <a href={whatsappLink("Hi Amar, I saw your portfolio and I'd like to talk about a project.")} target="_blank" rel="noreferrer" className={direct}>
                  <MessageCircle aria-hidden size={22} strokeWidth={1.7} className="shrink-0 text-emerald-300" />
                  <span><span className="block font-semibold text-zinc-50">Chat on WhatsApp</span><span className="text-[15px] text-zinc-400">{contact.whatsappLabel}</span></span>
                  <ArrowUpRight aria-hidden size={18} className="ml-auto shrink-0 text-zinc-500 group-hover:text-emerald-300" />
                </a>
                <a href={`mailto:${contact.email}`} className={direct}>
                  <Mail aria-hidden size={22} strokeWidth={1.7} className="shrink-0 text-emerald-300" />
                  <span className="min-w-0"><span className="block font-semibold text-zinc-50">Email</span><span className="block text-[15px] text-zinc-400 [overflow-wrap:anywhere]">{contact.email}</span></span>
                  <ArrowUpRight aria-hidden size={18} className="ml-auto shrink-0 text-zinc-500 group-hover:text-emerald-300" />
                </a>
              </div>
              <ul className="mt-5 flex flex-wrap gap-3">
                {socials.map(({ label: name, icon: Icon, url }) => (
                  <li key={name}><a href={url} target="_blank" rel="noreferrer" className="btn btn-quiet px-4"><Icon aria-hidden size={18} strokeWidth={1.8} className="text-zinc-400" />{name}</a></li>
                ))}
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
        </Section>
        <footer className="border-t border-white/10">
          <p className="mx-auto max-w-7xl px-5 py-10 text-zinc-400 sm:px-8">{site.footer}</p>
        </footer>
      </div>
    </div>
  )
}
