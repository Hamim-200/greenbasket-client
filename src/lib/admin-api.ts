import { api } from '@/lib/api'
import type { ApiResponse, PaginationMeta, UserStatus } from '@/types'
import type { AdminManager, AdminStats, AdminTransaction, TransactionStatus } from '@/types/admin'

export interface ManagerFilters {
  status?: UserStatus
  q?: string
  page?: number
}

export interface TransactionFilters {
  status?: TransactionStatus
  q?: string
  page?: number
}

export async function fetchAdminStats(days: 7 | 30) {
  const { data } = await api.get<ApiResponse<AdminStats>>('/stats/admin', { params: { days } })
  return data.data
}

export async function fetchManagers(filters: ManagerFilters) {
  const { data } = await api.get<ApiResponse<AdminManager[]>>('/admin/managers', { params: { ...filters, limit: 10 } })
  return data as ApiResponse<AdminManager[]> & { meta: PaginationMeta & { counts: Partial<Record<UserStatus, number>> } }
}

export async function setManagerStatus(id: string, status: 'active' | 'inactive') {
  const { data } = await api.patch<ApiResponse<{ _id: string; status: UserStatus }>>(`/admin/managers/${id}/status`, { status })
  return data
}

export async function fetchTransactions(filters: TransactionFilters) {
  const { data } = await api.get<ApiResponse<AdminTransaction[]>>('/admin/transactions', { params: { ...filters, limit: 10 } })
  return data as ApiResponse<AdminTransaction[]> & {
    meta: PaginationMeta & { totals: Partial<Record<TransactionStatus, { count: number; amount: number }>> }
  }
}
