import { useState } from 'react'
import axios from 'axios'
import { motion } from 'motion/react'
import { toast } from 'sonner'
import { Leaf, ShoppingBasket, ServerCrash, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

// Shape of the JSON our server returns from GET /api/health
interface HealthData {
  status: string
  environment: string
  time: string
}

interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}

const API_URL = import.meta.env.VITE_API_URL

function App() {
  const [health, setHealth] = useState<HealthData | null>(null)
  const [loading, setLoading] = useState(false)

  const checkServer = async () => {
    setLoading(true)
    try {
      const { data } = await axios.get<ApiResponse<HealthData>>(`${API_URL}/api/health`)
      setHealth(data.data)
      toast.success('Server is reachable', {
        description: `Environment: ${data.data.environment}`,
      })
    } catch (error) {
      setHealth(null)
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message ?? error.message
        : 'Unknown error'
      toast.error('Could not reach the server', { description: message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 p-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-md"
      >
        <Card>
          <CardHeader>
            <div className="mb-2 flex items-center gap-2 text-primary">
              <ShoppingBasket className="size-6" />
              <Leaf className="size-5" />
            </div>
            <CardTitle className="text-2xl">GreenBasket setup check</CardTitle>
            <CardDescription>
              Tailwind, shadcn/ui, Motion, Lucide icons and Sonner toasts are
              working if this card looks styled and animated.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-3 text-sm">
            <p>
              API URL:{' '}
              <code className="rounded bg-muted px-1.5 py-0.5">{API_URL || 'not set'}</code>
            </p>
            {health ? (
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-green-600" />
                <span>Server status:</span>
                <Badge>{health.status}</Badge>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-muted-foreground">
                <ServerCrash className="size-4" />
                <span>Server not checked yet</span>
              </div>
            )}
          </CardContent>

          <CardFooter>
            <Button className="w-full" onClick={checkServer} disabled={loading}>
              {loading ? 'Checking...' : 'Check server connection'}
            </Button>
          </CardFooter>
        </Card>
      </motion.div>
    </main>
  )
}

export default App