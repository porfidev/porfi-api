import {sendEmail} from "../services/resend.services.js";
import {Hono} from "hono";
import {sendEmailSchema} from "../schemas/email.schema.js";
import {z} from "zod";

export const emailRoutes = new Hono();

emailRoutes.post('/send', async (c) => {
    const body = await c.req.json();
    const parsed = sendEmailSchema.safeParse(body);

    console.log('parsed', parsed);
    if(!parsed.success) {
      return c.json({
        success: false,
        message: 'Invalid request body',
        error: z.flattenError(parsed.error)
      }, 400)
    }
    const { to, subject } = parsed.data;
    const { data, error } = await sendEmail(to, subject);

    if(error) {
      return c.json({
        success: false,
        message: 'No se pudo enviar',
        error
      })
    }

    return c.json({
        success: true,
        message: 'Email enviado',
        result: data
    })
})
