import { Link, isRouteErrorResponse, useRouteError } from 'react-router'
import { AlertTriangle, Home, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { NotFound } from '@/pages/errors/NotFound'

// Shown when a page crashes or a route fails to load (PDF: error page)
export function ErrorPage() {
  const error = useRouteError()

  if (isRouteErrorResponse(error) && error.status === 404) {
    return <NotFound />
  }

  const message = error instanceof Error ? error.message : 'An unexpected error occurred.'

  return (
    <section className="flex min-h-svh flex-col items-center justify-center bg-background px-4 text-center">
      <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <AlertTriangle className="size-10" />
      </div>
      <h1 className="text-3xl md:text-4xl">Something went wrong</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        Sorry, this page ran into a problem. Please try again. If it keeps happening, contact our support team.
      </p>
      {import.meta.env.DEV && (
        <pre className="mt-4 max-w-xl overflow-auto rounded-lg bg-muted p-3 text-left text-xs text-muted-foreground">
          {message}
        </pre>
      )}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button onClick={() => window.location.reload()}>
          <RotateCcw /> Try again
        </Button>
        <Button variant="outline" asChild>
          <Link to="/">
            <Home /> Back to home
          </Link>
        </Button>
      </div>
    </section>
  )
}
