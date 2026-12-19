import { Check, X } from 'lucide-react'
import { PASSWORD_RULES } from '@/lib/password'
import { cn } from '@/lib/utils'

// Live checklist under the Register password field
export function PasswordChecklist({ value }: { value: string }) {
  return (
    <ul className="grid gap-1 text-xs" aria-live="polite">
      {PASSWORD_RULES.map((rule) => {
        const ok = rule.test(value)
        return (
          <li key={rule.id} className={cn('flex items-center gap-1.5', ok ? 'text-success' : 'text-muted-foreground')}>
            {ok ? <Check className="size-3.5" /> : <X className="size-3.5" />}
            {rule.label}
          </li>
        )
      })}
    </ul>
  )
}
