import type {CreateEmailResponse} from 'resend'
import {Resend} from "resend";


const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(to: string, subject: string): Promise<CreateEmailResponse> {
    return resend.emails.send({
      from: 'porfi.dev contact from <onboarding@resend.dev>',
        to,
        subject,
        html: '<strong>Hola mundo</strong>'
    });
}
