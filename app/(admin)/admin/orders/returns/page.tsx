import { ReturnsTable } from "@/components/admin/returns-table"
import { ReturnsHeader } from "@/components/admin/returns-header"
import { ReturnsStats } from "@/components/admin/returns-stats"

export default function ReturnsPage() {
  return (
    <div className="space-y-6">
      <ReturnsHeader />
      <ReturnsStats />
      <ReturnsTable />
    </div>
  )
}
