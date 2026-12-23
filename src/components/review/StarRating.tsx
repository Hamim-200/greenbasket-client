import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

const STARS = [1, 2, 3, 4, 5]
const LABELS = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent']

const starClass = (filled: boolean) => (filled ? 'fill-saffron text-saffron' : 'text-muted-foreground/30')

// Read-only stars, used on review cards
export function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {STARS.map((star) => (
        <Star key={star} className={cn('size-4', starClass(star <= rating))} />
      ))}
    </div>
  )
}

// Clickable stars for the form. These are real radio buttons, so the arrow
// keys and screen readers work without extra code.
export function StarRatingInput({ value, onChange }: { value: number; onChange: (rating: number) => void }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">Your rating</legend>
      <div className="flex items-center gap-1">
        {STARS.map((star) => (
          <label key={star} className="cursor-pointer rounded-md p-1 has-focus-visible:ring-2 has-focus-visible:ring-ring">
            <input
              type="radio"
              name="rating"
              value={star}
              checked={value === star}
              onChange={() => onChange(star)}
              className="sr-only"
            />
            <Star className={cn('size-7 transition-colors', starClass(star <= value))} aria-hidden />
            <span className="sr-only">{`${star} out of 5, ${LABELS[star]}`}</span>
          </label>
        ))}
        <span className="ml-2 text-sm text-muted-foreground" aria-hidden>
          {LABELS[value]}
        </span>
      </div>
    </fieldset>
  )
}
