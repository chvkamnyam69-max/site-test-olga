import nodemailer from 'nodemailer'

export function mailerConfigured() {
  const { smtp, mailTo } = useRuntimeConfig()
  return Boolean(smtp.host && smtp.user && smtp.pass && mailTo)
}

export async function sendMail(subject: string, text: string) {
  const { smtp, mailTo } = useRuntimeConfig()
  const port = Number(smtp.port)
  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port,
    secure: port === 465,
    auth: { user: smtp.user, pass: smtp.pass },
  })
  await transporter.sendMail({
    from: `"Сайт салона" <${smtp.user}>`,
    to: mailTo,
    subject,
    text,
  })
}
