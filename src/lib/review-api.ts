import { api } from '@/lib/api'
import type { ApiResponse } from '@/types'
import type { Review, ReviewInput } from '@/types/review'

export async function fetchReviews() {
  const { data } = await api.get<ApiResponse<Review[]>>('/reviews', { params: { limit: 12 } })
  return data.data
}

export async function fetchMyReview() {
  const { data } = await api.get<ApiResponse<Review | null>>('/reviews/me')
  return data.data
}

export async function saveMyReview(body: ReviewInput) {
  const { data } = await api.put<ApiResponse<Review>>('/reviews/me', body)
  return data
}

export async function deleteMyReview() {
  const { data } = await api.delete<ApiResponse<null>>('/reviews/me')
  return data
}

// Admin only
export async function deleteReview(id: string) {
  const { data } = await api.delete<ApiResponse<null>>(`/reviews/${id}`)
  return data
}
