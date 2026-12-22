import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { cn } from '@/lib/utils'

// Product photo with a quiet placeholder if the link is broken
export function ProductImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(!src)

  if (failed) {
    return (
      <div className={cn('flex items-center justify-center text-muted-foreground/40', className)} aria-label={alt}>
        <ImageOff className="size-8" />
      </div>
    )
  }

  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={cn('object-contain', className)} />
}
