import { useState, type FormEvent } from 'react'
import { Loader2, Trash2 } from 'lucide-react'
import { StarRatingInput } from '@/components/review/StarRating'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useDeleteMyReview, useSaveReview } from '@/hooks/useReviews'
import type { Review } from '@/types/review'

const MIN_TEXT = 10
const MAX_TEXT = 300

interface ReviewDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  // The customer's existing review, if they wrote one before
  review: Review | null
  onSaved: () => void
}

export function ReviewDialog({ open, onOpenChange, review, onSaved }: ReviewDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{review ? 'Edit your review' : 'Write a review'}</DialogTitle>
          <DialogDescription>Your name, photo and review will be shown on our homepage.</DialogDescription>
        </DialogHeader>
        {/* The form mounts each time the dialog opens, so it always starts with the saved review */}
        <ReviewForm
          review={review}
          onDone={() => {
            onOpenChange(false)
            onSaved()
          }}
        />
      </DialogContent>
    </Dialog>
  )
}

function ReviewForm({ review, onDone }: { review: Review | null; onDone: () => void }) {
  const [rating, setRating] = useState(review?.rating ?? 0)
  const [text, setText] = useState(review?.text ?? '')
  const [area, setArea] = useState(review?.area ?? '')
  const [error, setError] = useState('')
  const save = useSaveReview()
  const remove = useDeleteMyReview()
  const busy = save.isPending || remove.isPending

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!rating) return setError('Please choose a star rating.')
    if (text.trim().length < MIN_TEXT) return setError(`Please write at least ${MIN_TEXT} characters.`)
    setError('')
    save.mutate({ rating, text: text.trim(), area: area.trim() }, { onSuccess: onDone })
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5" noValidate>
      <StarRatingInput value={rating} onChange={setRating} />

      <div className="grid gap-2">
        <Label htmlFor="review-text">Your review</Label>
        <Textarea
          id="review-text"
          rows={4}
          maxLength={MAX_TEXT}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="How were the products and the delivery?"
        />
        <p className="text-right text-xs text-muted-foreground tabular-nums">
          {text.length}/{MAX_TEXT}
        </p>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="review-area">Your area (optional)</Label>
        <Input
          id="review-area"
          maxLength={40}
          value={area}
          onChange={(event) => setArea(event.target.value)}
          placeholder="Dhanmondi"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="flex items-center justify-between gap-3">
        {review ? (
          <Button
            type="button"
            variant="ghost"
            className="text-destructive"
            disabled={busy}
            onClick={() => remove.mutate(undefined, { onSuccess: onDone })}
          >
            {remove.isPending ? <Loader2 className="animate-spin" /> : <Trash2 />}
            Delete
          </Button>
        ) : (
          <span />
        )}
        <Button type="submit" disabled={busy}>
          {save.isPending && <Loader2 className="animate-spin" />}
          {review ? 'Save changes' : 'Post review'}
        </Button>
      </div>
    </form>
  )
}
