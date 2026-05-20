import { z } from 'zod'

export const sendEmailSchema = z.object({
  to: z.email(),
  subject: z.string().min(10),
  comments: z.string().max(255),
})

export type sendEmailType = z.infer<typeof sendEmailSchema>
