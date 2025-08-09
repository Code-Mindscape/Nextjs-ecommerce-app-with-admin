import { OrdersTable } from "@/components/admin/orders-table"
import { OrdersHeader } from "@/components/admin/orders-header"
import { OrdersStats } from "@/components/admin/orders-stats"

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <OrdersHeader />
      <OrdersStats />
      <OrdersTable />
    </div>
  )
}
