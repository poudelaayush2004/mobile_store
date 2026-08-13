import HeroSection from '../../components/home/HeroSection'
import CategorySection from '../../components/home/CategorySection'
import FeaturedProducts from '../../components/home/FeaturedProducts'
import PromoBanner from '../../components/home/PromoBanner'
import NewArrivals from '../../components/home/NewArrivals'
import BestSellers from '../../components/home/BestSellers'
import Newsletter from '../../components/home/Newsletter'

function Home() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <FeaturedProducts />
      <PromoBanner />
      <NewArrivals />
      <BestSellers />
      <Newsletter />
    </>
  )
}

export default Home
