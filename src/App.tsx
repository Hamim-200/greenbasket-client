import { motion } from 'motion/react'
import { toast } from 'sonner'
import { Leaf, ShoppingCart, Truck, ShieldCheck, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

// Temporary design-system preview. Replaced by the real router in Task 4.2.
const swatches = [
  { name: 'Primary (basil)', className: 'bg-primary text-primary-foreground' },
  { name: 'Secondary (mint)', className: 'bg-secondary text-secondary-foreground' },
  { name: 'Saffron (offers)', className: 'bg-saffron text-saffron-foreground' },
  { name: 'Muted', className: 'bg-muted text-muted-foreground' },
  { name: 'Sidebar', className: 'bg-sidebar text-sidebar-foreground' },
  { name: 'Destructive', className: 'bg-destructive text-white' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

function App() {
  return (
    <main className="container-gb section-gb space-y-12">
      <motion.header
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ duration: 0.5 }}
        className="space-y-3"
      >
        <div className="flex items-center gap-2 text-primary">
          <Leaf className="size-7" />
          <span className="font-heading text-2xl font-bold">
            Green<span className="text-saffron">Basket</span>
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl">Design system preview</h1>
        <p className="max-w-2xl text-muted-foreground">
          Headings use Outfit, body text uses Inter. Every page will reuse these
          colours, buttons and cards so the whole site looks consistent.
        </p>
      </motion.header>

      <section className="space-y-4">
        <h2 className="text-2xl">Colours</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map((swatch) => (
            <div
              key={swatch.name}
              className={`flex h-24 items-end rounded-xl p-3 text-sm font-medium ${swatch.className}`}
            >
              {swatch.name}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl">Buttons and badges</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={() => toast.success('Added to cart')}>
            <ShoppingCart /> Add to cart
          </Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive" onClick={() => toast.error('Something went wrong')}>
            Destructive
          </Button>
          <Button size="lg">Shop now</Button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge>In stock</Badge>
          <Badge variant="secondary">Fruits</Badge>
          <Badge variant="outline">1 kg</Badge>
          <Badge className="bg-saffron text-saffron-foreground">-20%</Badge>
          <Badge variant="destructive">Out of stock</Badge>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl">Cards</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Leaf, title: 'Fresh and quality', text: 'Picked daily from trusted local stores.' },
            { icon: Truck, title: 'Fast home delivery', text: 'Groceries at your door the same day.' },
            { icon: ShieldCheck, title: 'Secure payment', text: 'Pay by card with Stripe or cash on delivery.' },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Card className="h-full transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="mb-2 flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
                    <item.icon className="size-5" />
                  </div>
                  <CardTitle className="font-heading text-lg">{item.title}</CardTitle>
                  <CardDescription>{item.text}</CardDescription>
                </CardHeader>
                <CardContent />
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    Learn more
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl">Alerts</h2>
        <Alert>
          <Info />
          <AlertTitle>Free delivery over ৳1,000</AlertTitle>
          <AlertDescription>
            Orders from one store above ৳1,000 are delivered for free.
          </AlertDescription>
        </Alert>
      </section>
    </main>
  )
}

export default App