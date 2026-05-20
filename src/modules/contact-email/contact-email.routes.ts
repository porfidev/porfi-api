import { Hono } from 'hono'
import { z } from 'zod'
import { sendEmailSchema } from './contact-email.schema.js'
import { sendContactEmail } from './contact-email.services.js'
import { verifyTurnstile } from './midlewares/index.js'

export const contactEmailRoutes = new Hono()

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

contactEmailRoutes.post('/send', verifyTurnstile(), async (c) => {
  const body = await c.req.json()
  const parsed = sendEmailSchema.safeParse(body)
  await sleep(3000)

  try {
    if (!parsed.success) {
      return c.json(
        {
          success: false,
          message: 'Invalid request body',
          error: z.flattenError(parsed.error),
        },
        400
      )
    }
    const { to, subject, comments } = parsed.data
    const { id } = await sendContactEmail(to, subject, comments)

    return c.json({
      success: true,
      message: 'Email enviado',
      result: { id },
    })
  } catch (error) {
    console.error('Error al enviar email', error)

    return c.json({
      success: false,
      message: 'Error al intentar enviar el email',
      error,
    })
  }
})
