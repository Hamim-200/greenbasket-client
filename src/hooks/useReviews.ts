import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { useAuth } from '@/hooks/useAuth'
import { getErrorMessage } from '@/lib/errors'
import { deleteMyReview, deleteReview, fetchMyReview, fetchReviews, saveMyReview } from '@/lib/review-api'
import type { ApiResponse } from '@/types'

export const useReviews = () => useQuery({ queryKey: ['reviews'], queryFn: fetchReviews })

// Only customers have a review of their own
export function useMyReview() {
  const { user } = useAuth()
  return useQuery({
    queryKey: ['my-review', user?.id],
    queryFn: fetchMyReview,
    enabled: user?.role === 'customer',
  })
}

// Every change shows a toast and reloads the homepage slider
function useReviewMutation<TInput, TData>(mutationFn: (input: TInput) => Promise<ApiResponse<TData>>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: (res) => {
      toast.success(res.message)
      queryClient.invalidateQueries({ queryKey: ['reviews'] })
      queryClient.invalidateQueries({ queryKey: ['my-review'] })
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}

export const useSaveReview = () => useReviewMutation(saveMyReview)
export const useDeleteMyReview = () => useReviewMutation<void, null>(deleteMyReview)
export const useDeleteReview = () => useReviewMutation(deleteReview)
