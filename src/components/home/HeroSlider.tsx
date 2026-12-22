import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { Apple, ArrowRight, Carrot, Citrus, Croissant, Fish, Leaf, Milk, Percent, Truck, Wheat, type LucideIcon } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Keyboard, Pagination } from 'swiper/modules'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'

interface Slide {
  eyebrow: string
  title: string
  highlight: string
  text: string
  cta: { label: string; to: string }
  bg: string
  icons: LucideIcon[]
  badge: { icon: LucideIcon; label: string }
}

const SLIDES: Slide[] = [
  {
    eyebrow: 'Farm fresh, every morning',
    title: 'Fresh groceries from',
    highlight: 'stores near you',
    text: 'Fruits, vegetables, dairy and more from trusted local stores in Dhaka, picked fresh and packed with care.',
    cta: { label: 'Shop Now', to: '/shop' },
    bg: 'from-secondary via-background to-secondary/60',
    icons: [Apple, Carrot, Leaf],
    badge: { icon: Leaf, label: '100% fresh produce' },
  },
  {
    eyebrow: 'Weekly deals',
    title: 'Save more on',
    highlight: 'your daily basket',
    text: 'Up to 20% off on fruits, dairy, meat and pantry staples. New offers from local stores every week.',
    cta: { label: 'See Offers', to: '/shop?onSale=true&sort=discount' },
    bg: 'from-saffron/25 via-background to-secondary/50',
    icons: [Citrus, Milk, Fish],
    badge: { icon: Percent, label: 'Up to 20% off' },
  },
  {
    eyebrow: 'Fast home delivery',
    title: 'From the shelf to',
    highlight: 'your door, today',
    text: 'Order from several stores in one checkout. Free delivery on store orders from ৳1,000. Pay by card or cash.',
    cta: { label: 'Start Shopping', to: '/shop' },
    bg: 'from-accent via-background to-saffron/15',
    icons: [Croissant, Wheat, Truck],
    badge: { icon: Truck, label: 'Free delivery from ৳1,000' },
  },
]

function SlideArt({ slide }: { slide: Slide }) {
  const [Main, Second, Third] = slide.icons
  const BadgeIcon = slide.badge.icon
  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm">
      <div className="absolute inset-6 rounded-full bg-primary/10" />
      <div className="absolute inset-14 flex items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl shadow-primary/30">
        <Main className="size-28" strokeWidth={1.4} />
      </div>
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-4 right-2 flex size-20 items-center justify-center rounded-2xl bg-saffron text-saffron-foreground shadow-lg"
      >
        <Second className="size-10" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-0 flex size-16 items-center justify-center rounded-2xl bg-card text-primary shadow-lg"
      >
        <Third className="size-8" />
      </motion.div>
      <div className="absolute right-0 bottom-0 flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-semibold shadow-lg">
        <BadgeIcon className="size-4 text-primary" /> {slide.badge.label}
      </div>
    </div>
  )
}

// Home hero: 3 slides with fade, autoplay and animated text
export function HeroSlider() {
  const [active, setActive] = useState(0)

  return (
    <section aria-label="Featured promotions" className="relative">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination, Keyboard]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop
        speed={700}
        autoplay={{ delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ clickable: true }}
        keyboard={{ enabled: true }}
        onSlideChange={(swiper) => setActive(swiper.realIndex)}
        className="hero-swiper"
      >
        {SLIDES.map((slide, index) => (
          <SwiperSlide key={slide.title}>
            <div className={cn('bg-gradient-to-br', slide.bg)}>
              <div className="container-gb grid min-h-[560px] items-center gap-10 py-16 md:grid-cols-2 md:py-20">
                <AnimatePresence mode="wait">
                  {active === index && (
                    <motion.div
                      key={`text-${index}`}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="space-y-6"
                    >
                      <p className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                        {slide.eyebrow}
                      </p>
                      <h1 className="text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
                        {slide.title} <span className="text-primary">{slide.highlight}</span>
                      </h1>
                      <p className="max-w-lg text-lg text-muted-foreground">{slide.text}</p>
                      <Button asChild size="lg" className="h-12 px-6 text-base">
                        <Link to={slide.cta.to}>
                          {slide.cta.label} <ArrowRight />
                        </Link>
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={active === index ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                  className="hidden md:block"
                >
                  <SlideArt slide={slide} />
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
