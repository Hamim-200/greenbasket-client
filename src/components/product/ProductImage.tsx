import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { cn } from '@/lib/utils'

// Product photo with a soft placeholder if the image link is broken
export function ProductImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(!src)

  if (failed) {
    return (
      <div className={cn('flex items-center justify-center bg-secondary/60 text-primary/40', className)} aria-label={alt}>
        <ImageOff className="size-10" />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn('object-contain', className)}
    />
  )
}
