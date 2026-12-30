/** A small TF-IDF search over the portfolio itself. Runs in the browser, no API needed. */
import { archive, mernApps, projects } from '../data/site'

type Doc = { name: string; kind: string; target: string; text: string }
export type Hit = Doc & { score: number }

const docs: Doc[] = [
  ...projects.map((p) => ({
    name: p.name,
    kind: p.kind,
    target: p.id,
    text: [p.name, p.kind, p.kind, p.description, ...(p.flow ?? []).map((f) => `${f.label} ${f.detail}`), ...(p.modules ?? []), ...p.stack].join(' '),
  })),
  ...archive.map((a) => ({
    name: a.name,
    kind: a.stack.join(', '),
    target: 'archive',
    text: [a.name, a.name, a.description, 'machine learning ML model', ...a.stack].join(' '),
  })),
  {
    name: 'MERN web apps',
    kind: mernApps.map((m) => m.name).join(', '),
    target: 'archive',
    text: `MERN web apps website MongoDB Express React Node.js shop store ${mernApps.map((m) => m.name).join(' ')}`,
  },
]

/** Words visitors use for things the project text calls something else. */
const synonyms: Record<string, string> = {
  chatbot: 'assistant', bot: 'assistant', voice: 'speech', mobile: 'android',
  factory: 'manufacturing', invoice: 'quotation', payment: 'billing', ecommerce: 'commerce',
}
const stop = new Set('a an and the of for to in on with its it is that by or plus where each own i me my need want build'.split(' '))

const tokens = (s: string) =>
  (s.toLowerCase().match(/[a-z0-9]+/g) ?? [])
    .filter((w) => !stop.has(w))
    .map((w) => (w.length > 3 ? w.replace(/(?<!s)s$/, '') : w))
    .map((w) => synonyms[w] ?? w)

const count = (words: string[]) => {
  const m = new Map<string, number>()
  for (const w of words) m.set(w, (m.get(w) ?? 0) + 1)
  return m
}

const indexed = docs.map((d) => count(tokens(d.text)))
const vocab = [...new Set(indexed.flatMap((m) => [...m.keys()]))]
const idf = (w: string) => Math.log((1 + docs.length) / (1 + indexed.filter((m) => m.has(w)).length)) + 1

const weigh = (m: Map<string, number>) => new Map([...m].map(([w, n]) => [w, (1 + Math.log(n)) * idf(w)]))
const norm = (m: Map<string, number>) => Math.hypot(...m.values()) || 1
const vectors = indexed.map(weigh)

export function search(query: string, limit = 3): Hit[] {
  // Unfinished words match by prefix, so results appear while typing.
  const words = tokens(query).flatMap((w) =>
    vocab.includes(w) || w.length < 3 ? [w] : vocab.filter((v) => v.startsWith(w)).slice(0, 3),
  )
  const q = weigh(count(words))
  return docs
    .map((d, i) => {
      let dot = 0
      for (const [w, x] of q) dot += x * (vectors[i].get(w) ?? 0)
      return { ...d, score: dot / (norm(q) * norm(vectors[i])) }
    })
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}
