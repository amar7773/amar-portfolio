import { contact } from '../data/site'

export type Enquiry = { name: string; email: string; project: string; message: string }

const body = (e: Enquiry) =>
  [`Hi Amar, I'm ${e.name}.`, e.project && `Project: ${e.project}`, e.message, `Reply to: ${e.email}`].filter(Boolean).join('\n\n')

export const whatsappLink = (text = '') =>
  `https://wa.me/${contact.whatsapp}${text && `?text=${encodeURIComponent(text)}`}`

export const whatsappEnquiry = (e: Enquiry) => whatsappLink(body(e))

export const emailEnquiry = (e: Enquiry) =>
  `mailto:${contact.email}?subject=${encodeURIComponent(e.project ? `Enquiry: ${e.project}` : `Project enquiry from ${e.name}`)}&body=${encodeURIComponent(body(e))}`
