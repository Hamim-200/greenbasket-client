import { motion } from 'motion/react'
import { ShoppingBasket } from 'lucide-react'

// Full-screen loader: used while the app checks the saved login (Phase 6)
// and while lazy pages load.
export function PageLoader({ label = 'Loading fresh groceries...' }: { label?: string }) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-5 bg-background" role="status" aria-live="polite">
      <motion.div
        className="flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ShoppingBasket className="size-8" />
      </motion.div>
      <div className="h-1.5 w-40 overflow-hidden rounded-full bg-muted">
        <motion.div
          className="h-full w-1/2 rounded-full bg-primary"
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  )
}
