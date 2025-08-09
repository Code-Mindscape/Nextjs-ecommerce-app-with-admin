import { TrackingHeader } from "@/components/admin/tracking-header"
import { TrackingStats } from "@/components/admin/tracking-stats"
import { TrackingTable } from "@/components/admin/tracking-table"
import { TrackingMap } from "@/components/admin/tracking-map"

export default function TrackingPage() {
  return (
    <div className="space-y-6">
      <TrackingHeader />
      <TrackingStats />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TrackingTable />
        </div>
        <div>
          <TrackingMap />
        </div>
      </div>
    </div>
  )
}
