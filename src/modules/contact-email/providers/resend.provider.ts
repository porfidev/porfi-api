import { Resend } from 'resend'
import type { ContactEmailProvider, SendContactEmailInput } from '../contact-email.types.js'

const resend = new Resend(process.env.RESEND_API_KEY)

export const resendEmailProvider: ContactEmailProvider = {
  async send({ to, subject, body = '' }: SendContactEmailInput) {
    const { data, error } = await resend.emails.send({
      from: 'porfi.dev Contact Form<contacto@mail.porfi.dev>',
      to: to,
      subject: subject,
      html: body,
    })

    if (error) {
      throw new Error(error.message)
    }

    return {
      id: data?.id,
    }
  },
}
