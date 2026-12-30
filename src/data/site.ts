/**
 * Everything you are likely to edit lives in this file:
 * your links, contact details, and all the text on the page.
 */
import {
  Boxes, BrainCircuit, Briefcase, Calculator, Factory, GitBranch, IdCard, Layers, MessagesSquare, MonitorSmartphone, MonitorUp, Plug,
  Radar, Rocket, Server, Smartphone, Store, Users, type LucideIcon,
} from 'lucide-react'

/* ------------------------------------------------------------------ */
/* 1. YOUR LINKS                                                       */
/* ------------------------------------------------------------------ */

export const links = {
  github: 'https://github.com/amar7773',
  linkedin: 'https://lnkd.in/p/e3bEq98P',
  fiverr: 'https://www.fiverr.com/pe/50VGLR3',
  upwork: '', // https://www.upwork.com/freelancers/your-id (hidden while empty)
}

/** The contact form opens WhatsApp or the visitor's email app, addressed to these. */
export const contact = {
  email: 'amarsingh17579@gmail.com',
  whatsapp: '919784247815', // country code + number, digits only
  whatsappLabel: '+91 97842 47815',
}

/* ------------------------------------------------------------------ */
/* 2. PROJECTS: `live` and `github` are optional. Every card also has  */
/*    an "Ask for a walkthrough" button that preselects it in Contact. */
/* ------------------------------------------------------------------ */

export type Preview = {
  /** Describes the picture for screen readers and search engines. */
  alt: string
  width: number
  height: number
  /** Shows a browser address bar above the picture. */
  address?: string
  /** True for an illustration with sample data; the enlarged view says so. */
  mockup?: boolean
}

export type Project = {
  id: string
  name: string
  kind: string
  description: string
  stack: string[]
  icon: LucideIcon
  /** Colour of the light behind the picture. */
  glow: string
  /** Files: public/images/projects/<id>.webp (large) and <id>-960.webp (small), both 16:9. */
  preview: Preview
  /** Shown under the enlarged picture: `flow` for steps in order, `modules` for parts of a system. */
  flow?: string[]
  modules?: string[]
  live?: string
  github?: string
}

export const projects: Project[] = [
  {
    id: 'lipsora',
    name: 'Lipsora',
    kind: 'Multi-tenant AI CX SaaS',
    description:
      'A full-stack platform where each company runs its own AI assistant, grounded in its own knowledge. Includes Razorpay billing and separate Super Admin and Company Admin dashboards.',
    stack: ['Python', 'FastAPI', 'Node.js', 'React', 'MongoDB', 'Vector Database (RAG)', 'Low-Latency LLM API'],
    icon: MessagesSquare,
    glow: '#6366f1',
    preview: {
      alt: 'Lipsora homepage with a 3D digital human beside the headline',
      width: 1450,
      height: 816,
      address: 'lipsora.swiftzap.in',
    },
    flow: ['Visitor question', 'Vector Database (RAG)', 'Low-Latency LLM API', 'Live talking avatar'],
    live: 'https://lipsora.swiftzap.in',
  },
  {
    id: 'erp-suite',
    name: 'Manufacturing ERP Web Suite',
    kind: 'Desktop ERP rebuilt for the web',
    description:
      'One web system for the whole plant, integrating Factory, HR, Process/QC, and Supplier Master modules and connected to the costing platform.',
    stack: ['React', 'Node.js', 'FastAPI', 'VPS Deployment'],
    icon: Factory,
    glow: '#10b981',
    preview: {
      alt: 'ERP dashboard mockup with work orders, attendance, QC pass rate, daily output and production stages',
      width: 1920,
      height: 1080,
      mockup: true,
    },
    modules: ['Factory', 'HR', 'Process / QC', 'Supplier Master'],
  },
  {
    id: 'costing',
    name: 'Manufacturing Costing & Quotation Platform',
    kind: 'Web + Offline Sync',
    description:
      'Turns product costings into quotations and Proforma Invoices, with PDF and Excel export. The desktop app works offline first and syncs to the cloud.',
    stack: ['React', 'Electron', 'Node.js', 'FastAPI', 'MongoDB'],
    icon: Calculator,
    glow: '#22d3ee',
    preview: {
      alt: 'Costing mockup with a component cost sheet beside a Proforma Invoice ready to export',
      width: 1920,
      height: 1080,
      mockup: true,
    },
    flow: ['Costing', 'Quotation', 'Proforma Invoice', 'PDF / Excel'],
  },
  {
    id: 'lead-extractor',
    name: 'B2B Lead Extractor & Intent Extension',
    kind: 'Conversational lead discovery',
    description:
      'Finds business leads in India and international markets from a plain-language prompt, using Overture Maps Places data. Comes with a URL-only Chrome extension.',
    stack: ['Python', 'DuckDB', 'Chrome Extension', 'React'],
    icon: Radar,
    glow: '#14b8a6',
    preview: {
      alt: 'Lead search mockup with a plain-language prompt, a map of results and a list of matching businesses',
      width: 1920,
      height: 1080,
      mockup: true,
    },
    flow: ['Prompt', 'Multi-language filters', 'DuckDB query', 'Lead list'],
  },
  {
    id: 'avtar-hr',
    name: 'Avtar_Hr',
    kind: 'Bilingual HR AI assistant',
    description:
      'A talking avatar that answers HR questions by voice, using NLP intent classification, RAG, and LLM tool calling. An API scores interviews automatically.',
    stack: ['Python', 'FastAPI', 'React', 'RAG', 'WebRTC'],
    icon: Users,
    glow: '#0ea5e9',
    preview: {
      alt: 'HR assistant mockup with a talking avatar, an English and Hindi chat and an interview score',
      width: 1920,
      height: 1080,
      mockup: true,
    },
    flow: ['Speech to text', 'Intent', 'RAG & tools', 'Avatar reply'],
  },
  {
    id: 'b2b-orders',
    name: 'B2B Order & Delivery Estimation Platform',
    kind: 'Mobile ordering for business buyers',
    description:
      'Business customers place orders and see delivery estimates from an Android app, backed by a Node.js API and an admin panel.',
    stack: ['React Native', 'Node.js', 'MongoDB'],
    icon: Smartphone,
    glow: '#34d399',
    preview: {
      alt: 'Ordering mockup with an admin order list beside an Android app showing a delivery estimate',
      width: 1920,
      height: 1080,
      mockup: true,
    },
    modules: ['Android app', 'Order management', 'Delivery estimates', 'Admin panel'],
  },
]

export type Link = { label: string; url: string }
/** `art` picks the drawing on the card: a decision forest, a spam classifier or a price model. */
export type ArchiveItem = { art: 'forest' | 'classes' | 'fit'; name: string; description: string; stack: string[]; links: Link[] }

export const archive: ArchiveItem[] = [
  {
    art: 'forest',
    name: 'Patient Health Risk Prediction',
    description: 'Predicts patient health risk from clinical inputs and serves it through an API.',
    stack: ['Random Forest', 'FastAPI'],
    links: [{ label: 'Source', url: 'https://github.com/amar7773/Health_Monitring' }],
  },
  {
    art: 'classes',
    name: 'Email Spam Prediction System',
    description: 'Text classifier that separates spam from genuine email.',
    stack: ['NLTK', 'TF-IDF', 'Logistic Regression', 'FastAPI'],
    links: [{ label: 'Source', url: 'https://github.com/amar7773/email-spam-message-detectaion' }],
  },
  {
    art: 'fit',
    name: 'California House Price & Loan Risk Models',
    description: 'Two models: one estimates house prices, the other loan risk.',
    stack: ['Scikit-learn', 'FastAPI'],
    links: [
      { label: 'House price', url: 'https://github.com/amar7773/House_price_prediction' },
      { label: 'Loan risk', url: 'https://github.com/amar7773/loan-risk-analysis' },
    ],
  },
]

/** An app without a `github` link is shown as plain text. */
export const mernApps = [
  { name: 'Foodify', github: 'https://github.com/amar7773/Foodify' },
  { name: 'SBM E-Commerce', github: '' },
  { name: 'Growvix', github: '' },
]

/* ------------------------------------------------------------------ */
/* 3. EVERYTHING ELSE                                                  */
/* ------------------------------------------------------------------ */

export const site = {
  brand: 'Amar.dev',
  badge: 'Open to Freelance & AI/ML Roles',
  headline: "Hi, I'm Amar Singh Rathore",
  subheadline:
    'AI/ML Engineer & Full-Stack SaaS Developer building Generative AI, RAG systems, and scalable B2B web platforms.',
  metrics: ['10+ Production & ML Projects', 'Full-Stack SaaS & ERP', 'RAG & LLM Agents'],
  pitch:
    'Available for custom AI RAG chatbots, FastAPI backends, and full-stack SaaS development (Fiverr / Direct).',
  location: 'Jodhpur, Rajasthan, India',
  footer: '© 2026 Amar Singh Rathore. Built in Rajasthan, India.',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export type TimelineItem = {
  when: string
  current?: boolean
  title: string
  place: string
  /** Department or focus, shown under the title. */
  focus?: string
  url?: string
  points: string[]
  /** One icon per point, for current roles. */
  icons?: LucideIcon[]
}

/** Every entry marked `current` gets a full-width panel; the rest become cards. */
export const timeline: TimelineItem[] = [
  {
    when: 'Current',
    current: true,
    title: 'AI/ML Engineer',
    place: 'Signet AI',
    url: 'https://signetai.in',
    points: [
      'Architecting multi-tenant AI SaaS platforms',
      'Converting legacy desktop ERPs into web systems',
      'Building B2B lead-discovery pipelines using DuckDB and Overture Maps',
    ],
    icons: [Boxes, MonitorUp, Radar],
  },
  {
    when: 'Current',
    current: true,
    title: 'Software Engineer',
    focus: 'App & Software Development',
    place: 'Steelglow LLP',
    points: [
      'Full-stack web, desktop, and mobile application development',
      'ERP and costing software architecture',
      'API integrations',
      'Production deployments',
    ],
    icons: [MonitorSmartphone, Factory, Plug, Rocket],
  },
  {
    when: 'Until August 2026',
    title: 'Python Developer Intern',
    place: 'CodeAlpha',
    points: ['Built Python automation tools, a Stock Portfolio Tracker, and interactive CLI/GUI apps'],
  },
  {
    when: 'Expected 2027',
    title: 'MCA',
    place: 'G.D. Memorial College',
    points: [],
  },
  {
    when: '2025',
    title: 'BCA',
    place: 'Jai Narain Vyas University (JNVU), Jodhpur',
    points: [],
  },
]

export const skills: { title: string; icon: LucideIcon; items: string[] }[] = [
  {
    title: 'AI & Machine Learning',
    icon: BrainCircuit,
    items: ['Python', 'LLMs', 'RAG', 'ChromaDB', 'Groq', 'AI Agents', 'Prompt Engineering', 'TensorFlow', 'Scikit-learn', 'NLP', 'Pandas', 'NumPy'],
  },
  {
    title: 'Backend & Databases',
    icon: Server,
    items: ['FastAPI', 'Node.js', 'Express.js', 'MongoDB', 'DuckDB', 'REST APIs', 'Razorpay Integration'],
  },
  {
    title: 'Frontend & Platforms',
    icon: Layers,
    items: ['React.js', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Native', 'Electron', 'Git', 'GitHub', 'Hostinger VPS', 'WebRTC'],
  },
]

const allSocials: { label: string; icon: LucideIcon; url: string }[] = [
  { label: 'GitHub', icon: GitBranch, url: links.github },
  { label: 'LinkedIn', icon: IdCard, url: links.linkedin },
  { label: 'Fiverr', icon: Store, url: links.fiverr },
  { label: 'Upwork', icon: Briefcase, url: links.upwork },
]
export const socials = allSocials.filter((s) => s.url)

/**
 * Skills proven by a project but not named in its `stack` above.
 * Use project ids, archive names, 'MERN web apps' or 'This website'.
 */
export const skillProof: Record<string, string[]> = {
  LLMs: ['lipsora', 'avtar-hr'],
  RAG: ['lipsora', 'avtar-hr'],
  NLP: ['avtar-hr', 'Email Spam Prediction System'],
  Python: ['Patient Health Risk Prediction', 'Email Spam Prediction System', 'California House Price & Loan Risk Models'],
  Pandas: ['California House Price & Loan Risk Models'],
  NumPy: ['California House Price & Loan Risk Models'],
  'Node.js': ['MERN web apps'],
  'Express.js': ['MERN web apps'],
  MongoDB: ['MERN web apps'],
  'REST APIs': ['b2b-orders', 'avtar-hr'],
  'Razorpay Integration': ['lipsora'],
  'React.js': ['lipsora', 'erp-suite', 'costing', 'lead-extractor', 'avtar-hr', 'MERN web apps', 'This website'],
  TypeScript: ['This website'],
  Vite: ['This website'],
  'Tailwind CSS': ['This website'],
  Git: ['This website'],
  GitHub: ['This website'],
  'Hostinger VPS': ['erp-suite'],
}

/** Quick searches offered under the hero search. */
export const sampleSearches = ['AI SaaS in Python', 'Manufacturing ERP', 'Android app', 'Voice assistant']
