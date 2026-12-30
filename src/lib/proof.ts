/** Connects each skill to the projects that use it. */
import { archive, links, mernApps, projects, skillProof } from '../data/site'

export type Proof = { name: string; note: string; image?: string; target?: string; url?: string }

const all: Record<string, Proof> = {
  ...Object.fromEntries(projects.map((p) => [p.id, { name: p.name, note: p.kind, image: p.id, target: p.id }])),
  ...Object.fromEntries(archive.map((a) => [a.name, { name: a.name, note: a.stack.join(', '), target: 'archive' }])),
  'MERN web apps': { name: 'MERN web apps', note: mernApps.map((m) => m.name).join(', '), target: 'archive' },
  'This website': { name: 'This website', note: 'React, TypeScript, Vite and Tailwind CSS', url: `${links.github}/amar-portfolio` },
}

export function proofOf(skill: string): Proof[] {
  const fromStack = [
    ...projects.filter((p) => p.stack.includes(skill)).map((p) => p.id),
    ...archive.filter((a) => a.stack.includes(skill)).map((a) => a.name),
  ]
  return [...new Set([...fromStack, ...(skillProof[skill] ?? [])])].map((k) => all[k]).filter(Boolean)
}
