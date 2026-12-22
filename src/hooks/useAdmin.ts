import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { fetchAdminStats, fetchManagers, fetchTransactions, setManagerStatus, type ManagerFilters, type TransactionFilters } from '@/lib/admin-api'
import { getErrorMessage } from '@/lib/errors'

export const useAdminStats = (days: 7 | 30) =>
  useQuery({ queryKey: ['admin-stats', days], queryFn: () => fetchAdminStats(days), placeholderData: keepPreviousData })

export const useManagers = (filters: ManagerFilters) =>
  useQuery({ queryKey: ['admin-managers', filters], queryFn: () => fetchManagers(filters), placeholderData: keepPreviousData })

export const useTransactions = (filters: TransactionFilters) =>
  useQuery({ queryKey: ['admin-transactions', filters], queryFn: () => fetchTransactions(filters), placeholderData: keepPreviousData })

export function useSetManagerStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: 'active' | 'inactive' }) => setManagerStatus(id, status),
    onSuccess: (res) => {
      toast.success(res.message)
      // The store list in the shop changes too
      for (const key of ['admin-managers', 'admin-stats', 'stores', 'products', 'categories']) {
        queryClient.invalidateQueries({ queryKey: [key] })
      }
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })
}
