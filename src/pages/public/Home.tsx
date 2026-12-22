import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { HeroSlider } from '@/components/home/HeroSlider'
import { HowItWorks } from '@/components/home/HowItWorks'
import { Reviews } from '@/components/home/Reviews'
import { ShopByCategory } from '@/components/home/ShopByCategory'
import { ShopByStore } from '@/components/home/ShopByStore'
import { SpecialOffers } from '@/components/home/SpecialOffers'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'

export function Home() {
  return (
    <>
      <HeroSlider />
      <ShopByCategory />
      <FeaturedProducts />
      <SpecialOffers />
      <ShopByStore />
      <WhyChooseUs />
      <Reviews />
      <HowItWorks />
    </>
  )
}
