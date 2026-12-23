import { useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { PenLine } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Autoplay, Pagination } from 'swiper/modules'
import { ReviewCard } from '@/components/review/ReviewCard'
import { ReviewDialog } from '@/components/review/ReviewDialog'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useAuth } from '@/hooks/useAuth'
import { useDeleteReview, useMyReview, useReviews } from '@/hooks/useReviews'
import type { Review } from '@/types/review'
import 'swiper/css'
import 'swiper/css/pagination'

// "/?review=1" opens the form. Visitors are sent to Login with this address,
// so the form is waiting for them when they come back.
const OPEN_PARAM = 'review'

export function Reviews() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const { data: reviews = [], isLoading, isError, refetch } = useReviews()
  const myReview = useMyReview()
  const removeReview = useDeleteReview()
  const [removing, setRemoving] = useState<Review | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const isCustomer = user?.role === 'customer'
  // Wait until we know if the customer already has a review, so the form opens filled in
  const formOpen = isCustomer && myReview.isSuccess && params.has(OPEN_PARAM)

  const setFormOpen = (open: boolean) => {
    const next = new URLSearchParams(params)
    if (open) next.set(OPEN_PARAM, '1')
    else next.delete(OPEN_PARAM)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  // After Login the page starts at the top, so move down to the review that was just saved
  const showSection = () => sectionRef.current?.scrollIntoView({ block: 'center' })

  const handleWrite = () => {
    if (user) setFormOpen(true)
    else navigate('/login', { state: { from: { pathname: '/', search: `?${OPEN_PARAM}=1` } } })
  }

  // Managers and admins run the shop, so they don't review it
  const writeButton = (!user || isCustomer) && (
    <Button variant="outline" onClick={handleWrite} disabled={isCustomer && myReview.isLoading}>
      <PenLine />
      {myReview.data ? 'Edit your review' : 'Write a review'}
    </Button>
  )

  return (
    <section ref={sectionRef} className="section-gb">
      <div className="container-gb">
        <Reveal>
          <div className="mb-8 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading title="What our customers say" description="Reviews from GreenBasket shoppers." className="mb-0" />
            {writeButton}
          </div>
        </Reveal>

        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <Skeleton className="h-56 rounded-2xl" />
            <Skeleton className="hidden h-56 rounded-2xl md:block" />
            <Skeleton className="hidden h-56 rounded-2xl xl:block" />
          </div>
        ) : isError ? (
          <div className="rounded-2xl border bg-card p-10 text-center">
            <p className="text-muted-foreground">Reviews could not be loaded.</p>
            <Button variant="link" onClick={() => refetch()}>
              Try again
            </Button>
          </div>
        ) : reviews.length === 0 ? (
          <div className="rounded-2xl border bg-card p-10 text-center">
            <p className="font-medium">No reviews yet</p>
            <p className="mt-1 text-sm text-muted-foreground">Shopped with us? Be the first to share your experience.</p>
          </div>
        ) : (
          <Swiper
            // Swiper reads "loop" only once, so start again when the number of reviews changes
            key={reviews.length}
            modules={[Autoplay, Pagination, A11y]}
            spaceBetween={16}
            slidesPerView={1}
            loop={reviews.length > 3}
            autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true }}
            breakpoints={{ 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }}
            className="reviews-swiper !pb-12"
          >
            {reviews.map((review) => (
              <SwiperSlide key={review._id} className="!h-auto">
                <ReviewCard review={review} onRemove={user?.role === 'admin' ? () => setRemoving(review) : undefined} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>

      <ReviewDialog open={formOpen} onOpenChange={setFormOpen} review={myReview.data ?? null} onSaved={showSection} />

      <AlertDialog open={Boolean(removing)} onOpenChange={(open) => !open && setRemoving(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove this review?</AlertDialogTitle>
            <AlertDialogDescription>
              The review by {removing?.name} will be deleted from the homepage. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep it</AlertDialogCancel>
            <AlertDialogAction onClick={() => removing && removeReview.mutate(removing._id)}>Remove</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  )
}
