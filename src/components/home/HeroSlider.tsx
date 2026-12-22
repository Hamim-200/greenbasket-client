import { useState } from 'react'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Keyboard, Pagination } from 'swiper/modules'
import { Button } from '@/components/ui/button'
import { ingredient } from '@/lib/ingredients'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'

interface Slide {
  title: string
  text: string
  cta: { label: string; to: string }
  photos: [string, string, string] // main, back-left, front-right
}

const SLIDES: Slide[] = [
  {
    title: 'Fresh groceries from stores near you',
    text: 'Fruits, vegetables, dairy and daily essentials from trusted local stores in Dhaka, delivered the same day.',
    cta: { label: 'Start shopping', to: '/shop' },
    photos: ['Broccoli', 'Carrots', 'Tomato'],
  },
  {
    title: 'Weekly deals on everyday essentials',
    text: 'Bread, eggs, cheese and pantry staples with new discounts every week. You always see the final price before paying.',
    cta: { label: 'See offers', to: '/shop?onSale=true&sort=discount' },
    photos: ['Bread', 'Eggs', 'Cheddar Cheese'],
  },
  {
    title: 'Many stores, one checkout',
    text: 'Add items from different shops and pay once by card or cash. Delivery is free on store orders from ৳1,000.',
    cta: { label: 'Browse stores', to: '/shop' },
    photos: ['Strawberries', 'Banana', 'Orange'],
  },
]

// Hides a photo that fails to load instead of showing a broken image
function Photo({ name, className }: { name: string; className: string }) {
  return (
    <img
      src={ingredient(name)}
      alt=""
      className={className}
      onError={(e) => {
        e.currentTarget.style.display = 'none'
      }}
    />
  )
}

export function HeroSlider() {
  const [active, setActive] = useState(0)

  return (
    <section aria-label="GreenBasket highlights" className="border-b bg-secondary/40">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination, Keyboard]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop
        speed={700}
        autoplay={{ delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ clickable: true }}
        keyboard={{ enabled: true }}
        onSlideChange={(swiper) => setActive(swiper.realIndex)}
        className="hero-swiper"
      >
        {SLIDES.map((slide, index) => (
          <SwiperSlide key={slide.title}>
            <div className="container-gb grid min-h-[520px] items-center gap-10 pt-12 pb-20 md:grid-cols-2">
              <motion.div
                initial={false}
                animate={active === index ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="max-w-lg"
              >
                <h1 className="text-4xl leading-tight font-bold text-balance sm:text-5xl">{slide.title}</h1>
                <p className="mt-4 text-lg text-muted-foreground">{slide.text}</p>
                <Button asChild size="lg" className="mt-8 h-11 px-6">
                  <Link to={slide.cta.to}>
                    {slide.cta.label} <ArrowRight />
                  </Link>
                </Button>
              </motion.div>

              <motion.div
                initial={false}
                animate={active === index ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="relative mx-auto aspect-square w-full max-w-[420px]"
                aria-hidden
              >
                <div className="absolute inset-[6%] rounded-full bg-card shadow-sm ring-1 ring-border" />
                <Photo name={slide.photos[1]} className="absolute top-[14%] left-[4%] w-[42%] drop-shadow-md" />
                <Photo name={slide.photos[0]} className="absolute top-1/2 left-1/2 w-[62%] -translate-x-1/2 -translate-y-1/2 drop-shadow-lg" />
                <Photo name={slide.photos[2]} className="absolute right-[2%] bottom-[8%] w-[40%] drop-shadow-md" />
              </motion.div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
