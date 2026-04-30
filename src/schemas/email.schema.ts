import {z} from "zod";

export const sendEmailSchema = z.object({
  to: z.email(),
  subject: z.string().min(10)
})

export type sendEmailType = z.infer<typeof sendEmailSchema>;
