import { ShippingMethodsHeader } from "@/components/admin/shipping-methods-header"
import { MethodsTable } from "@/components/admin/methods-table"
import { MethodsStats } from "@/components/admin/methods-stats"

export default function ShippingMethodsPage() {
  return (
    <div className="space-y-6">
      <ShippingMethodsHeader />
      <MethodsStats />
      <MethodsTable />
    </div>
  )
}
