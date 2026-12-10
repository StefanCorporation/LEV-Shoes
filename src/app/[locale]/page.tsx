import Hero from '@/app/components/hero/Hero'
import Collection from '@/app/components/collection/Collection'
import FeaturedCollection from '@/app/components/featuredCollection/FeaturedCollection'
import Preloader from '@/app/components/preloader/Preloader'
import BrandStory from '@/app/components/brand-story/BrandStory'
import BrandVision from '@/app/components/brand-vision/BrandVision'
import BrandCutting from '@/app/components/brand-cutting/BrandCutting'
import ShoeAssembly from '@/app/components/shoe-assembly/ShoeAssembly'
import PromoFilm from '@/app/components/promo-film/PromoFilm'
import Footer from '@/app/components/footer/Footer'

export default function Home() {
  return (
    <main>
      <Preloader />
      <Hero />
      <Collection />
      <FeaturedCollection />
      <BrandStory />
      <BrandVision />
      <BrandCutting />
      <ShoeAssembly />
      <PromoFilm />
      <Footer />
    </main>
  )
}
