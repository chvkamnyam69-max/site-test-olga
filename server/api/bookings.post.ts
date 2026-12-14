import { serviceCategories } from '../data/services'

const bad = (message: string) => createError({ statusCode: 400, message })
const clean = (value: unknown, max: number) =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (clean(body?.website, 100)) return { ok: true }

  const date = clean(body?.date, 10)
  const time = clean(body?.time, 5)
  const name = clean(body?.name, 80)
  const phone = clean(body?.phone, 30)
  const service = serviceCategories
    .flatMap((category) => category.items)
    .find((item) => item.slug === clean(body?.service, 60))
  const digits = phone.replace(/\D/g, '')
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Moscow' })

  if (!service) throw bad('Выберите услугу.')
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)) || date < today) {
    throw bad('Выберите дату не раньше сегодняшней.')
  }
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) throw bad('Выберите время.')
  if (name.length < 2) throw bad('Укажите имя.')
  if (digits.length < 10 || digits.length > 15) throw bad('Проверьте номер телефона.')
  if (body?.consent !== true) throw bad('Нужно согласие на обработку данных.')

  const subject = `Заявка: ${service.name}, ${date} ${time}`
  const text = [
    'Новая заявка с сайта',
    `Услуга: ${service.name}`,
    `Дата и время: ${date} ${time}`,
    `Имя: ${name}`,
    `Телефон: ${phone}`,
  ].join('\n')

  if (!mailerConfigured()) {
    if (import.meta.dev) {
      console.log(`[заявка]\n${subject}\n${text}`)
      return { ok: true }
    }
    throw createError({ statusCode: 500, message: 'Не удалось отправить заявку. Попробуйте позже.' })
  }

  try {
    await sendMail(subject, text)
  } catch (error) {
    console.error(error)
    throw createError({ statusCode: 502, message: 'Не удалось отправить заявку. Попробуйте позже.' })
  }

  return { ok: true }
})
