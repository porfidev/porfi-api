import type { ContactEmailProvider } from './contact-email.types.js'
import { resendEmailProvider } from './providers/index.js'

const provider: ContactEmailProvider = resendEmailProvider

export async function sendContactEmail(to: string, subject: string, message: string = '') {
  return provider.send({
    to,
    subject,
    body: `<strong>Hola ${message}</strong>`,
  })
}
