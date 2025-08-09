import { CustomerAnalyticsHeader } from "@/components/admin/customer-analytics-header"
import { CustomerOverview } from "@/components/admin/customer-overview"
import { CustomerSegmentation } from "@/components/admin/customer-segmentation"
import { CustomerLifetime } from "@/components/admin/customer-lifetime"
import { CustomerBehavior } from "@/components/admin/customer-behavior"
import { CustomerRetention } from "@/components/admin/customer-retention"

export default function CustomerAnalyticsPage() {
  return (
    <div className="space-y-6">
      <CustomerAnalyticsHeader />
      <CustomerOverview />
      <div className="grid gap-6 md:grid-cols-2">
        <CustomerSegmentation />
        <CustomerLifetime />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <CustomerBehavior />
        <CustomerRetention />
      </div>
    </div>
  )
}
