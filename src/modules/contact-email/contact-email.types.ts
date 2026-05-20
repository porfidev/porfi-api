export type SendContactEmailInput = {
  to: string;
  subject: string;
  body?: string;
}

export type SendContactEmailOutput = {
  id?: string;
}

export type ContactEmailProvider = {
  send(input: SendContactEmailInput): Promise<SendContactEmailOutput>;
}
