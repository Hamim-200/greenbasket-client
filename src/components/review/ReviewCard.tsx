import { Trash2 } from 'lucide-react'
import { StarRating } from '@/components/review/StarRating'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { formatDate, getInitials } from '@/lib/format'
import type { Review } from '@/types/review'

interface ReviewCardProps {
  review: Review
  // Passed only for admins: shows the remove button
  onRemove?: () => void
}

export function ReviewCard({ review, onRemove }: ReviewCardProps) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border bg-card p-6">
      <div className="flex h-8 items-center justify-between">
        <StarRating rating={review.rating} />
        {onRemove && (
          <Button variant="ghost" size="icon" className="size-8" onClick={onRemove} aria-label={`Remove the review by ${review.name}`}>
            <Trash2 />
          </Button>
        )}
      </div>
      <blockquote className="mt-3 flex-1 leading-relaxed wrap-anywhere">{review.text}</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <Avatar className="size-10">
          <AvatarImage src={review.image || undefined} alt="" className="object-cover" />
          <AvatarFallback className="bg-secondary text-sm font-semibold text-secondary-foreground">
            {getInitials(review.name)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{review.name}</p>
          <p className="truncate text-xs text-muted-foreground">
            {[review.area, formatDate(review.createdAt, false)].filter(Boolean).join(' · ')}
          </p>
        </div>
      </figcaption>
    </figure>
  )
}
