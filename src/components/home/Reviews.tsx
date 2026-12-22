import { Star } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Autoplay, Pagination } from 'swiper/modules'
import { Reveal } from '@/components/shared/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { getInitials } from '@/lib/format'
import 'swiper/css'
import 'swiper/css/pagination'

// Sample reviews for the demo. Replace them with real customer feedback later.
const REVIEWS = [
  { name: 'Tahmina Akter', area: 'Dhanmondi', rating: 5, text: 'The mangoes were exactly as ripe as the photo. I ordered in the morning and cooked with them for lunch.' },
  { name: 'Imran Hossain', area: 'Mirpur 10', rating: 5, text: 'I buy rice, dal and oil for the month here. Prices match my local shop and I no longer carry 20 kg up the stairs.' },
  { name: 'Nadia Chowdhury', area: 'Gulshan 1', rating: 4, text: 'The fish was cleaned and packed on ice. Delivery was late once, but support called me before it arrived.' },
  { name: 'Rafiq Islam', area: 'Uttara', rating: 5, text: 'One checkout for two different stores is the best part. I paid by card and got everything in one trip.' },
  { name: 'Sharmin Sultana', area: 'Mohammadpur', rating: 5, text: 'Cash on delivery makes it easy for my parents. The rider waited while my mother checked the eggs.' },
]

export function Reviews() {
  return (
    <section className="section-gb">
      <div className="container-gb">
        <Reveal>
          <SectionHeading title="What our customers say" description="Feedback from shoppers across Dhaka." />
        </Reveal>
        <Swiper
          modules={[Autoplay, Pagination, A11y]}
          spaceBetween={16}
          slidesPerView={1}
          loop
          autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          breakpoints={{ 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }}
          className="reviews-swiper !pb-12"
        >
          {REVIEWS.map((review) => (
            <SwiperSlide key={review.name} className="!h-auto">
              <figure className="flex h-full flex-col rounded-2xl border bg-card p-6">
                <div className="flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className={i < review.rating ? 'size-4 fill-saffron text-saffron' : 'size-4 text-muted-foreground/30'} />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 leading-relaxed">{review.text}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
                    {getInitials(review.name)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{review.name}</p>
                    <p className="text-xs text-muted-foreground">{review.area}</p>
                  </div>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
