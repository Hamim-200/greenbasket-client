import type { LucideIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

interface StatCardProps {
  label: string
  value: string | number
  icon: LucideIcon
  hint?: string
  loading?: boolean
}

export function StatCard({ label, value, icon: Icon, hint, loading }: StatCardProps) {
  return (
    <Card className="gap-0 py-0 shadow-none">
      <CardContent className="flex items-start justify-between gap-3 p-4 sm:p-5">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{label}</p>
          {loading ? <Skeleton className="mt-2 h-7 w-16" /> : <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>}
          {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
        </div>
        <span className="hidden size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary min-[420px]:flex">
          <Icon className="size-5" />
        </span>
      </CardContent>
    </Card>
  )
}
