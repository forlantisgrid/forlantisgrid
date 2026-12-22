import Hero from '../components/sections/Hero'
import ProductGrid from '../components/sections/ProductGrid'
import CTA from '../components/sections/CTA'
import { featuredProducts } from '../data/index'

export default function Home() {
  return (
    <div>
      <Hero />
      <ProductGrid products={featuredProducts} />
      <CTA />
    </div>
  )
}
