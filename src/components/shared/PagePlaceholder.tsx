import { Hammer } from 'lucide-react'
import { EmptyState } from '@/components/shared/EmptyState'

interface PagePlaceholderProps {
  title: string
  phase: string
}

// Temporary content for pages we have not built yet.
// Each one is replaced by the real page in the phase shown.
export function PagePlaceholder({ title, phase }: PagePlaceholderProps) {
  return (
    <div className="container-gb py-12">
      <EmptyState icon={Hammer} title={title} description={`This page is built in ${phase}.`} />
    </div>
  )
}
