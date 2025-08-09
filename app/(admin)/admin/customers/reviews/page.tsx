import { ReviewsTable } from "@/components/admin/reviews-table"
import { ReviewsHeader } from "@/components/admin/reviews-header"
import { ReviewsStats } from "@/components/admin/reviews-stats"

export default function ReviewsPage() {
  return (
    <div className="space-y-6">
      <ReviewsHeader />
      <ReviewsStats />
      <ReviewsTable />
    </div>
  )
}
