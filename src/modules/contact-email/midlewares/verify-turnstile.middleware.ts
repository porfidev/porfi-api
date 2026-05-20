import 'dotenv/config'
import type { MiddlewareHandler } from 'hono'

export type TurnstileVerifyResponse = {
  success: boolean
  challenge_ts: string
  hostname: string
  'error-codes': string[]
  action: string
  cdata: string
  metadata: {
    ephemeral_id: string
  }
}

export function verifyTurnstile(): MiddlewareHandler {
  return async (c, next) => {
    const secretKey = process.env.TURNSTILE_SECRET_KEY
    if (!secretKey) {
      return c.json({ success: false, message: 'Turnstile secret is not configured' })
    }

    const body = await c.req.raw.clone().json()
    const captchaToken = body.token

    if (!captchaToken) {
      return c.json({ success: false, message: 'Turnstile token is required' }, 400)
    }

    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        secret: secretKey,
        response: captchaToken,
      }),
    })

    const result = (await response.json()) as TurnstileVerifyResponse

    if (!result.success) {
      return c.json(
        {
          success: false,
          message: 'Turnstile token is invalid',
          errors: result['error-codes'] ?? [],
        },
        403
      )
    }

    await next()
  }
}
