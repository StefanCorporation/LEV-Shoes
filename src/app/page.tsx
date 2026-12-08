import Hero from './components/hero/Hero'
import Collection from './components/collection/Collection'
import FeaturedCollection from './components/featuredCollection/FeaturedCollection'
import Preloader from './components/preloader/Preloader'
import BrandStory from './components/brand-story/BrandStory'
import BrandVision from './components/brand-vision/BrandVision'
import BrandCutting from './components/brand-cutting/BrandCutting'
import ShoeAssembly from './components/shoe-assembly/ShoeAssembly'
import PromoFilm from './components/promo-film/PromoFilm'
import Footer from './components/footer/Footer'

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
