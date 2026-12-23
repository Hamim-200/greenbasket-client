// A customer's review of GreenBasket, as returned by GET /api/reviews
export interface Review {
  _id: string
  rating: number
  text: string
  area: string
  name: string
  image: string
  createdAt: string
}

export interface ReviewInput {
  rating: number
  text: string
  area: string
}
