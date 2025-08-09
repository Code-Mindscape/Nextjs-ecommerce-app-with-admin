import { ProductAnalyticsHeader } from "@/components/admin/product-analytics-header"
import { ProductPerformance } from "@/components/admin/product-performance"
import { CategoryAnalysis } from "@/components/admin/category-analysis"
import { ProductTrends } from "@/components/admin/product-trends"
import { InventoryInsights } from "@/components/admin/inventory-insights"

export default function ProductAnalyticsPage() {
  return (
    <div className="space-y-6">
      <ProductAnalyticsHeader />
      <ProductPerformance />
      <div className="grid gap-6 md:grid-cols-2">
        <CategoryAnalysis />
        <ProductTrends />
      </div>
      <InventoryInsights />
    </div>
  )
}
