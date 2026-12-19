import { Eye } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import type { Role } from '@/types'

/**
 * DEVELOPMENT ONLY (removed in Phase 6).
 * A small box in the bottom-left corner to preview the UI as each role
 * before real login exists. It never renders in a production build.
 */
export function DevRolePreview() {
  const { user, previewAs } = useAuth()

  if (!import.meta.env.DEV) return null

  return (
    <div className="fixed bottom-4 left-4 z-[60] flex items-center gap-2 rounded-xl border bg-background/95 px-3 py-2 text-xs shadow-lg backdrop-blur">
      <Eye className="size-4 text-primary" />
      <label htmlFor="dev-role" className="font-medium">
        Preview as
      </label>
      <select
        id="dev-role"
        className="rounded-md border bg-background px-2 py-1"
        value={user?.role ?? ''}
        onChange={(event) => previewAs((event.target.value || null) as Role | null)}
      >
        <option value="">Visitor</option>
        <option value="customer">Customer</option>
        <option value="manager">Store Manager</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  )
}
