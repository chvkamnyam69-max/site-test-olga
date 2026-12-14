export interface Service {
  slug: string
  name: string
  price: string
}

export interface ServiceCategory {
  title: string
  items: Service[]
}
