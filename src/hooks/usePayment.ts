import { useEffect } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { cancelPayment, confirmPayment } from '@/lib/payment-api'

const MAX_CHECKS = 6 // about 15 seconds of "still processing"

function useRefreshShop(done: boolean) {
  const queryClient = useQueryClient()
  useEffect(() => {
    if (!done) return
    for (const key of [['cart'], ['my-orders'], ['customer-stats'], ['products'], ['product']]) {
      queryClient.invalidateQueries({ queryKey: key })
    }
  }, [done, queryClient])
}

// Success page: asks our server, and checks again while Stripe is still processing
export function usePaymentConfirm(sessionId: string | null) {
  const query = useQuery({
    queryKey: ['payment-confirm', sessionId],
    queryFn: () => confirmPayment(sessionId!),
    enabled: Boolean(sessionId),
    retry: false,
    refetchOnWindowFocus: false,
    refetchInterval: (q) => (q.state.data?.data.status === 'Pending' && q.state.dataUpdateCount < MAX_CHECKS ? 2500 : false),
  })
  useRefreshShop(Boolean(query.data && query.data.data.status !== 'Pending'))
  return query
}

// Cancel page: tells our server to release the stock (the cart is kept)
export function usePaymentCancel() {
  const mutation = useMutation({ mutationFn: cancelPayment })
  useRefreshShop(mutation.isSuccess)
  return mutation
}
