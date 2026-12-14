export const salon = {
  name: 'Ольга',
  phone: '[ТЕЛЕФОН]',
  address: '[АДРЕС]',
  hours: '[ЧАСЫ РАБОТЫ]',
}

export const salonTel = `tel:${salon.phone.replace(/[^\d+]/g, '')}`
