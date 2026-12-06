export type ShoppingLink = {
  url: string
  price: number | null
}

export type ShoppingItem = {
  id: string
  description: string
  imageUrl: string | null
  links: ShoppingLink[]
  targetPrice: number | null
  purchased: boolean
  order: number
  userId: string
  createdAt: Date
}
