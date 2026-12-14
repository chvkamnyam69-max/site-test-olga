import type { ServiceCategory } from '~~/shared/types/service'

const price = '[ЦЕНА]'

export const serviceCategories: ServiceCategory[] = [
  {
    title: 'Волосы',
    items: [
      { slug: 'haircut', name: 'Женская стрижка', price },
      { slug: 'coloring', name: 'Окрашивание', price },
      { slug: 'styling', name: 'Укладка', price },
    ],
  },
  {
    title: 'Ногти',
    items: [
      { slug: 'manicure', name: 'Маникюр', price },
      { slug: 'pedicure', name: 'Педикюр', price },
      { slug: 'gel-polish', name: 'Покрытие гель-лаком', price },
    ],
  },
  {
    title: 'Брови и ресницы',
    items: [
      { slug: 'brow-shaping', name: 'Коррекция бровей', price },
      { slug: 'brow-tint', name: 'Окрашивание бровей', price },
      { slug: 'lash-lamination', name: 'Ламинирование ресниц', price },
    ],
  },
  {
    title: 'Косметология',
    items: [
      { slug: 'face-cleaning', name: 'Чистка лица', price },
      { slug: 'peeling', name: 'Пилинг', price },
      { slug: 'face-massage', name: 'Массаж лица', price },
    ],
  },
]
