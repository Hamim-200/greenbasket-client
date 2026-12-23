import type { Product } from '@/types/catalog'

export type ChatRole = 'user' | 'model'

export type ChatProduct = Pick<
  Product,
  '_id' | 'name' | 'image' | 'unit' | 'price' | 'finalPrice' | 'discountPercent' | 'stock' | 'store' | 'category'
>

export interface ChatMessage {
  id: string
  role: ChatRole
  text: string
  products?: ChatProduct[]
  failed?: boolean // the assistant could not answer this question
}

export interface ChatReply {
  reply: string
  products: ChatProduct[]
}
