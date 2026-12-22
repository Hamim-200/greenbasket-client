import { api } from '@/lib/api'
import type { ApiResponse } from '@/types'
import type { PaymentResult } from '@/types/order'

// The server asks Stripe itself. The redirect alone never proves a payment.
export async function confirmPayment(sessionId: string) {
  const { data } = await api.get<ApiResponse<PaymentResult>>('/payment/confirm', { params: { session_id: sessionId } })
  return data
}

export async function cancelPayment(tranId: string) {
  const { data } = await api.post<ApiResponse<PaymentResult>>('/payment/cancel', { tranId })
  return data
}
