import { SalesHeader } from "@/components/admin/sales-header"
import { SalesOverview } from "@/components/admin/sales-overview"
import { SalesChart } from "@/components/admin/sales-chart"
import { RevenueBreakdown } from "@/components/admin/revenue-breakdown"
import { TopPerformers } from "@/components/admin/top-performers"
import { SalesGoals } from "@/components/admin/sales-goals"

export default function SalesAnalyticsPage() {
  return (
    <div className="space-y-6">
      <SalesHeader />
      <SalesOverview />
      <div className="grid gap-6 md:grid-cols-2">
        <SalesChart />
        <RevenueBreakdown />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <TopPerformers />
        <SalesGoals />
      </div>
    </div>
  )
}
