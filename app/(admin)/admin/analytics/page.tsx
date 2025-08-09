import { AnalyticsHeader } from "@/components/admin/analytics-header"
import { AnalyticsOverview } from "@/components/admin/analytics-overview"
import { SalesChart } from "@/components/admin/sales-chart"
import { TopProducts } from "@/components/admin/top-products"
import { CustomerInsights } from "@/components/admin/customer-insights"

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <AnalyticsHeader />
      <AnalyticsOverview />
      <div className="grid gap-6 md:grid-cols-2">
        <SalesChart />
        <TopProducts />
      </div>
      <CustomerInsights />
    </div>
  )
}
