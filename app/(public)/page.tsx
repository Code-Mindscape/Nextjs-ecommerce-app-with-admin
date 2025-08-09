import { HeroSlider } from "@/components/hero-slider"
import { FeaturedProducts } from "@/components/featured-products"
import { CategoryGrid } from "@/components/category-grid"
import { TrendingProducts } from "@/components/trending-products"
import { NewsletterSection } from "@/components/newsletter-section"
import { BrandShowcase } from "@/components/brand-showcase"
import { TestimonialsSection } from "@/components/testimonials-section"
import { StatsSection } from "@/components/stats-section"
import { QuickDeals } from "@/components/quick-deals"

export default function HomePage() {
  return (
    <div className="space-y-0">
      <HeroSlider />
      <div className="container space-y-16 py-12">
        <QuickDeals />
        <CategoryGrid />
        <FeaturedProducts />
        <StatsSection />
        <TrendingProducts />
        <BrandShowcase />
        <TestimonialsSection />
      </div>
      <NewsletterSection />
    </div>
  )
}
