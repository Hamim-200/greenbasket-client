import { Link } from 'react-router'
import { motion } from 'motion/react'
import { Home, SearchX, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function NotFound() {
  return (
    <section className="container-gb flex min-h-[70svh] flex-col items-center justify-center py-16 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative mb-8"
      >
        <span className="font-heading text-[7rem] leading-none font-bold text-secondary sm:text-[10rem]">404</span>
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
            <SearchX className="size-10" />
          </span>
        </span>
      </motion.div>
      <h1 className="text-3xl md:text-4xl">This aisle is empty</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you are looking for does not exist or has moved. Let&apos;s get you back to fresh groceries.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link to="/">
            <Home /> Back to home
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/shop">
            <ShoppingBag /> Browse the shop
          </Link>
        </Button>
      </div>
    </section>
  )
}
